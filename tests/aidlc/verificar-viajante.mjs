// Teste de integração do AI-DLC. Execute na raiz com bun tests/aidlc/verificar-viajante.mjs.
// Não cria trabalho, sessão, auditoria ou aprovação.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadGraph } from '../../.codex/tools/aidlc-graph.ts';
import { effectiveSupportAgents, loadAgents } from '../../.codex/tools/aidlc-lib.ts';
import { shippedInlineContextEntries, markdownFilesUnder } from '../../.codex/tools/aidlc-inline-context.ts';

const role = 'aidlc-viajante-agent';
const read = path => readFileSync(path, 'utf8');
const agent = Bun.TOML.parse(read(`.codex/agents/${role}.toml`));
const [, metadata, body] = read(`.codex/agents/${role}.md`).split(/^---\r?\n/m);
const persona = Bun.YAML.parse(metadata);
assert.equal(agent.name, role);
assert.equal(persona.name, role);
assert.equal(persona.disallowedTools, 'Task');
assert.equal(agent.description, persona.description.trim());
assert.equal(agent.developer_instructions.trim(), body.trim());
assert.equal(loadAgents().find(a => a.slug === role)?.display_name, persona.display_name);
assert.equal(JSON.parse(read('.codex/tools/data/agent-tiers.json')).viajante, 'judgment');
assert.ok(read('.agents/skills/viajante/SKILL.md').includes(role));
const knowledge = `aidlc/spaces/default/knowledge/${role}`;
const warnings = [];
const files = markdownFilesUnder(resolve(knowledge), knowledge, warnings);
assert.ok(files.some(f => f.rel === `${knowledge}/jornadas.md`));

const expected = new Map([
  ['requirements-analysis', ['aidlc-product-agent']],
  ['rough-mockups', ['aidlc-design-agent', 'aidlc-product-agent']],
  ['refined-mockups', ['aidlc-design-agent', 'aidlc-product-agent']],
  ['build-and-test', ['aidlc-quality-agent', 'aidlc-devsecops-agent']]
]);
const stages = loadGraph().filter(s => s.support_agents.includes(role));
assert.deepEqual(stages.map(s => s.slug).sort(), [...expected.keys()].sort());
for (const stage of stages) {
  assert.equal(stage.mode, 'inline');
  const team = expected.get(stage.slug);
  assert.equal(stage.lead_agent, team[0]);
  for (const [scope, state, active] of [
    ['enterprise', null, true],
    ['feature', '- **Collaborators**: on', true],
    ['enterprise', '- **Collaborators**: off', false]
  ]) {
    const support_agents = effectiveSupportAgents(stage, scope, state);
    const entries = shippedInlineContextEntries(
      { ...stage, support_agents }, resolve('.codex'), '.codex', warnings
    );
    const roster = entries.filter(e => e.persona).map(e => e.agent);
    assert.deepEqual(roster, active ? [...team, role] : [team[0]], stage.slug);
  }
  console.log(`OK ${stage.slug} — ${[...team, role].join(', ')}`);
}
assert.deepEqual(warnings, []);
