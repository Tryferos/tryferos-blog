import path from 'node:path';
import type { ESTree, Rule } from '@oxlint/plugins';

const kinds = {
  components: 'components',
  hooks: 'hooks',
  lib: 'lib',
  data: 'data',
} as const;

type Kind = (typeof kinds)[keyof typeof kinds];

type ExportKind = 'components' | 'hooks' | 'lib' | 'value';

const componentName = /^[A-Z]/;
const hookName = /^use[A-Z]/;
const componentExtension = '.tsx';

const allowedExports: { [kind in Kind]: ExportKind[] } = {
  components: ['components', 'value'],
  hooks: ['hooks', 'value'],
  lib: ['lib', 'value'],
  data: ['value'],
};

const isKind = (segment: string): segment is Kind =>
  Object.values<string>(kinds).includes(segment);

function nearestKind(file: string) {
  return path.dirname(file).split(path.sep).findLast(isKind);
}

function exportKindOf(name: string, isFunction: boolean): ExportKind {
  if (!isFunction) return 'value';
  if (hookName.test(name)) return kinds.hooks;
  if (componentName.test(name)) return kinds.components;
  return kinds.lib;
}

type NamedExport = { name: string; kind: ExportKind; node: ESTree.Node };

function exportsOf(declaration: ESTree.Declaration): NamedExport[] {
  if (declaration.type === 'FunctionDeclaration') {
    const name = declaration.id?.name ?? '';
    return [{ name, kind: exportKindOf(name, true), node: declaration }];
  }
  if (declaration.type !== 'VariableDeclaration') return [];
  return declaration.declarations.flatMap(declarator => {
    const { id, init } = declarator;
    if (id.type !== 'Identifier') return [];
    const isFunction =
      init?.type === 'ArrowFunctionExpression' ||
      init?.type === 'FunctionExpression';
    return [
      { name: id.name, kind: exportKindOf(id.name, isFunction), node: id },
    ];
  });
}

const homeOf: { [kind in ExportKind]: string } = {
  components: 'components/',
  hooks: 'hooks/',
  lib: 'lib/',
  value: 'data/',
};

export const fileKindPlacement: Rule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      misplacedExport:
        "'{{name}}' belongs in a '{{home}}' folder, not in '{{kind}}/'. Move it next to the code of its kind.",
      componentsNeedJsx:
        "Files in 'components/' are .tsx components. Move '{{file}}' to 'hooks/', 'lib/' or 'data/'.",
    },
  },
  create(context) {
    const file = context.filename;
    const kind = nearestKind(file);
    if (!kind) return {};
    const isComponentFile = path.extname(file) === componentExtension;
    if (kind === kinds.components && !isComponentFile) {
      return {
        Program(program) {
          context.report({
            node: program,
            messageId: 'componentsNeedJsx',
            data: { file: path.basename(file) },
          });
        },
      };
    }
    return {
      ExportNamedDeclaration(node) {
        if (!node.declaration) return;
        for (const exported of exportsOf(node.declaration)) {
          const isAllowed = allowedExports[kind].includes(exported.kind);
          if (isAllowed) continue;
          context.report({
            node: exported.node,
            messageId: 'misplacedExport',
            data: { name: exported.name, home: homeOf[exported.kind], kind },
          });
        }
      },
    };
  },
};
