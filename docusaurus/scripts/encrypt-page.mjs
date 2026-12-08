import fs from 'node:fs/promises';
import path from 'node:path';
import { encrypt } from 'pagecrypt';

async function main() {
  const password = process.env.PAGE_PASSWORD;

  if (!password) {
    throw new Error('PAGE_PASSWORD が設定されていません');
  }

  // Docusaurusのビルド出力先
  const candidates = [
    'build/docs/pc/Splunk/Configs/macros/index.html',
    'build/docs/company/project-info.html',
  ];

  let targetFile = null;

  // 対象HTMLを探す
  for (const candidate of candidates) {
    try {
      await fs.access(candidate);
      targetFile = candidate;
      break;
    } catch {
      // 次の候補を確認
    }
  }

  if (!targetFile) {
    throw new Error(
      '保護対象のHTMLが見つかりません。build/docs/company/project-info を確認してください。'
    );
  }

  console.log(`暗号化対象: ${targetFile}`);

  // 一時ファイルに暗号化結果を出力
  const tempFile = `${targetFile}.encrypted`;

  try {
    await encrypt(targetFile, tempFile, password);

    // 元のHTMLを暗号化済みHTMLに置き換える
    await fs.rename(tempFile, targetFile);

    console.log('パスワード保護が完了しました！');
  } catch (error) {
    await fs.rm(tempFile, { force: true });
    throw error;
  }
}

main().catch((error) => {
  console.error('暗号化エラー:', error);
  process.exitCode = 1;
});