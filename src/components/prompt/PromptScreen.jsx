import { useState } from 'react';
import { ClipboardCopy, Check, FileCode2, Zap, FolderGit2, Rocket, Upload, History, Settings, Code2 } from 'lucide-react';
import { useToast } from '../ui/Toast';

const PROMPT_TEMPLATE = 'Quero que cries (ou atualizes) uma plataforma/website seguindo EXATAMENTE o formato abaixo. Nao respondas com explicacoes longas nem blocos de codigo soltos. Responde apenas com um unico objeto JSON valido, sem markdown, sem texto antes ou depois.\n\nO JSON deve ter este formato:\n\n{\n  "summary": "descricao curta do que o projeto faz e das decisoes tecnicas principais",\n  "files": [\n    {\n      "path": "caminho/relativo/do/ficheiro.ext",\n      "action": "create | update | delete",\n      "originalContent": "conteudo atual do ficheiro (obrigatorio se action=update; vazio se create; vazio se delete)",\n      "newContent": "novo conteudo completo do ficheiro (vazio se action=delete)"
    }\n  ]\n}\n\nREGRAS OBRIGATORIAS:\n\n1. Stack e ambiente:\n   - React 18 + Vite + Tailwind CSS 3\n   - JavaScript (JSX, sem TypeScript)\n   - lucide-react para icones\n   - Nada de bibliotecas pesadas que nao estejam ja no package.json\n   - O codigo tem de compilar com Vite sem avisos criticos\n\n2. Sintaxe e seguranca de build:\n   - Ternarios JSX SEMPRE em multiplas linhas (cond ? (\n       <>...</>\n     ) : (\n       <>...</>\n     )) - nunca numa linha so\n   - Imports sem extensao (import X from \"./X\")\n   - Sem escape/unescape (deprecated)\n   - dangerouslySetInnerHTML so quando for estritamente necessario e sempre com HTML controlado\n   - Sem confirm(), alert() ou prompt() - usar Modal do projeto\n   - Sem console.log em codigo final\n   - Aspas duplas em atributos JSX, simples em JS\n   - Sem caracteres Unicode decorativos (…, —, ·, →) em strings JS\n\n3. Estrutura de ficheiros (obrigatoria):\n   - Cada componente num ficheiro proprio, export function NomeComponente(props)\n   - Pastas: src/lib, src/context, src/components/<area>\n   - Ficheiros de logica puros em src/lib (sem imports de React)\n   - Um componente com max ~130 linhas\n\n4. Deploy no Vercel:\n   - package.json com \"build\": \"node vercel-build.mjs\"\n   - vercel-build.mjs com process.exit(0) no fim\n   - vercel.json com framework vite e outputDirectory dist\n\n5. Autenticacao e tokens:\n   - Nunca hard-coded em codigo\n   - Tokens apenas em memoria (session-only), nunca em localStorage/sessionStorage/cookies\n   - O utilizador cola o token na UI quando precisa\n\n6. Entrega:\n   - Responde SEMPRE com um unico objeto JSON (nada de markdown, nada de texto em volta)\n   - O campo summary deve ser uma frase clara em PT\n   - Para ficheiros que ja existem e vais alterar, usa action=update e inclui originalContent exato\n   - Se o projeto for novo, todos os ficheiros com action=create\n   - Ordena os ficheiros por dependencia (config, lib, components, App, main)\n\n7. Estilo visual:\n   - Nao usar emojis no UI\n   - Paleta navy/electric quando o projeto nao tiver design proprio\n   - Mobile-first, sem overflow horizontal, botoes com altura >=36px\n\nContexto do projeto atual (NUX CODE), caso o pedido seja uma continuacao:\n- Workspace mobile para GitHub + Vercel\n- Tabs: Home, Repos, Editor, Aplicar, Upload, Vercel, History, Settings, Prompt\n- lib/github.js com wrapper da API GitHub\n- lib/vercel.js com wrapper da API Vercel\n- lib/cache.js com cache de 5 min para listRepos e listProjects\n- lib/session.js com token GitHub em memoria\n- lib/vercelSession.js com token Vercel em memoria\n- context/GitHubContext.jsx para conexao\n- components/ui/{Toast,Spinner,Modal,EmptyState}.jsx\n- Design: navy #04081a, electric #2f7bff, glass, glow\n\nProjeto que quero agora:\n<<<DESCREVE AQUI O QUE QUERES>>>\n\nResponde apenas com o JSON.';

export function PromptScreen() {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROMPT_TEMPLATE);
      } else {
        const ta = document.createElement('textarea');
        ta.value = PROMPT_TEMPLATE;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      toast.push('success', 'Prompt copiado');
      setTimeout(function () { setCopied(false); }, 1800);
    } catch (e) {
      toast.push('error', 'Nao foi possivel copiar');
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-4">
      <div className="glass rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 text-electric">
          <FileCode2 size={18} />
          <span className="font-semibold text-slate-100">Prompt para projetos futuros</span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Copia o texto abaixo e cola no chat sempre que quiseres criar um novo site/plataforma. O modelo ja vai saber que tem de responder no formato summary+files que o NUX CODE consegue aplicar automaticamente.
        </p>
      </div>

      <button
        onClick={copy}
        className="w-full h-12 rounded-lg bg-electric hover:bg-electric-deep text-white font-medium inline-flex items-center justify-center gap-2 shadow-glow-sm"
      >
        {copied ? (
          <>
            <Check size={16} />
            <span>Copiado</span>
          </>
        ) : (
          <>
            <ClipboardCopy size={16} />
            <span>Copiar prompt</span>
          </>
        )}
      </button>

      <div className="glass rounded-xl p-3">
        <div className="text-[11px] text-slate-500 mb-2">Pre-visualizacao</div>
        <pre className="text-[11px] text-slate-300 whitespace-pre-wrap break-words font-mono leading-relaxed max-h-[60vh] overflow-y-auto">
{PROMPT_TEMPLATE}
        </pre>
      </div>

      <div className="glass rounded-xl p-3 space-y-2">
        <div className="text-[11px] text-slate-500 uppercase tracking-wider">Como usar</div>
        <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
          <li>Clica em <span className="text-electric">Copiar prompt</span></li>
          <li>Cola no chat e substitui <span className="text-amber-300">&lt;&lt;&lt;DESCREVE AQUI O QUE QUERES&gt;&gt;&gt;</span> pela descricao do novo projeto</li>
          <li>O modelo responde com um unico JSON (summary + files)</li>
          <li>Abre o tab <span className="text-electric">Aplicar</span>, escolhe o repositorio, cola o JSON e clica em <span className="text-electric">Aplicar e commitar</span></li>
          <li>Os ficheiros sao criados/atualizados automaticamente no GitHub</li>
        </ol>
      </div>
    </div>
  );
}
