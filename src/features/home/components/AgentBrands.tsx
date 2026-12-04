import ClaudeIcon from '@lobehub/icons/es/Claude/components/Mono.js';
import GeminiIcon from '@lobehub/icons/es/Gemini/components/Mono.js';
import GrokIcon from '@lobehub/icons/es/Grok/components/Mono.js';
import OpenAiIcon from '@lobehub/icons/es/OpenAI/components/Mono.js';
import OpenCodeIcon from '@lobehub/icons/es/OpenCode/components/Mono.js';

import { Row } from '@/components/shared/Row';

const agentBrands = [
  { name: 'Claude', BrandIcon: ClaudeIcon },
  { name: 'ChatGPT', BrandIcon: OpenAiIcon },
  { name: 'Gemini', BrandIcon: GeminiIcon },
  { name: 'Grok', BrandIcon: GrokIcon },
  { name: 'OpenCode', BrandIcon: OpenCodeIcon },
];

export function AgentBrands() {
  return (
    <Row
      render={<ul aria-label="AI agents" />}
      gap="md"
      wrap
      className="items-center"
    >
      {agentBrands.map(({ name, BrandIcon }) => (
        <li key={name} className="text-muted-foreground">
          <BrandIcon className="size-6" />
        </li>
      ))}
    </Row>
  );
}
