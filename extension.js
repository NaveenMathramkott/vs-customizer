
const vscode = require('vscode');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {


	console.log('Congratulations, your extension "vs-customizer" is now active!');

	const disposable = vscode.commands.registerCommand('vs-customizer.helloWorld', function () {

		vscode.window.showInformationMessage('Hello World from vs customizer!');
	});

	context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
	activate,
	deactivate
}
