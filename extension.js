const vscode = require('vscode');
const path = require('path');
const { validarDocumento } = require('./validador');
const catalogoJson = require('./catalogo.json');

let temporizadorDiagnostico = null;

function construirItems(lista) {
    return lista.map((item) => {
        const completion = new vscode.CompletionItem(
            item.label,
            vscode.CompletionItemKind[item.kind] || vscode.CompletionItemKind.Text
        );
        completion.detail = item.detail;
        completion.documentation = new vscode.MarkdownString(item.doc);
        return completion;
    });
}

// Se construyen una sola vez para no recrear objetos en cada pulsación.
const ITEMS_ALTO = construirItems(catalogoJson.alto);
const ITEMS_MEDIO = ITEMS_ALTO.concat(construirItems(catalogoJson.medio));
const ITEMS_BAJO = ITEMS_MEDIO.concat(construirItems(catalogoJson.bajo));

function detectarNivelCabecera(documento) {
    // Cabecera v3: tras la línea 1 pueden haber líneas vacías, comentarios `//` y directivas `#!` en cualquier orden.
    const limite = Math.min(documento.lineCount, 20);
    for (let i = 0; i < limite; i++) {
        const texto = documento.lineAt(i).text.trim();
        if (!texto || texto.startsWith('//')) {
            continue;
        }
        if (!texto.startsWith('#!')) {
            break; // primera línea de código: termina la cabecera
        }
        const m = texto.toLowerCase().match(/^#!\s*(?:modulo|module)\s+(alto|medio|bajo|high|medium|low)\b/);
        if (m) {
            if (m[1] === 'bajo' || m[1] === 'low') return 'bajo';
            if (m[1] === 'medio' || m[1] === 'medium') return 'medio';
            return 'alto';
        }
    }
    return 'alto';
}

function activate(context) {
    const coleccionDiagnosticos = vscode.languages.createDiagnosticCollection('radixmatix');
    const rutaScript = path.join(context.extensionPath, 'server', 'rm_check.py');
    context.subscriptions.push(coleccionDiagnosticos);

    if (vscode.window.activeTextEditor) {
        validarDocumento(vscode.window.activeTextEditor.document, coleccionDiagnosticos, rutaScript);
    }

    context.subscriptions.push(
        vscode.workspace.onDidOpenTextDocument((doc) => {
            validarDocumento(doc, coleccionDiagnosticos, rutaScript);
        }),
        vscode.workspace.onDidSaveTextDocument((doc) => {
            validarDocumento(doc, coleccionDiagnosticos, rutaScript);
        }),
        vscode.workspace.onDidChangeTextDocument((evento) => {
            if (temporizadorDiagnostico) {
                clearTimeout(temporizadorDiagnostico);
            }
            temporizadorDiagnostico = setTimeout(() => {
                validarDocumento(evento.document, coleccionDiagnosticos, rutaScript);
            }, 300);
        }),
        vscode.workspace.onDidCloseTextDocument((doc) => {
            coleccionDiagnosticos.delete(doc.uri);
        }),
        vscode.languages.registerCompletionItemProvider('radixmatix', {
            provideCompletionItems(documento) {
                const nivel = detectarNivelCabecera(documento);
                if (nivel === 'bajo') return ITEMS_BAJO;
                if (nivel === 'medio') return ITEMS_MEDIO;
                return ITEMS_ALTO;
            }
        })
    );
}

function deactivate() {
    if (temporizadorDiagnostico) {
        clearTimeout(temporizadorDiagnostico);
        temporizadorDiagnostico = null;
    }
}

module.exports = { activate, deactivate };
