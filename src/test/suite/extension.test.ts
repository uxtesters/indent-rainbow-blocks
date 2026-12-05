import * as assert from 'assert';
import * as vscode from 'vscode';
import { getSelectionRanges } from '../../extension';

suite('Extension Test Suite', () => {
  test('selection decorations include non-empty selections only', () => {
    const selections = [
      new vscode.Selection(0, 0, 0, 0),
      new vscode.Selection(1, 4, 0, 1),
      new vscode.Selection(2, 2, 2, 8),
    ];

    const ranges = getSelectionRanges(selections);

    assert.strictEqual(ranges.length, 2);
    assert.deepStrictEqual(ranges.map(range => [
      range.start.line,
      range.start.character,
      range.end.line,
      range.end.character,
    ]), [
      [0, 1, 1, 4],
      [2, 2, 2, 8],
    ]);
  });

  test('extension activates and its status command runs', async () => {
    const extension = vscode.extensions.all.find(candidate => candidate.packageJSON.name === 'indent-rainbow-blocks');
    assert.ok(extension, 'extension should be available in the test host');

    await extension.activate();
    await vscode.commands.executeCommand('indent-rainbow-blocks.live');
    assert.strictEqual(extension.isActive, true);
  });
});
