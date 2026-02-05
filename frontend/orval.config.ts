import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    // バックエンドのOpenAPI定義URLを指定
    input: 'http://localhost:3000/doc',
    output: {
      mode: 'tags-split', // タグごとにファイルを分割するモード
      // 出力先のベースディレクトリを指定
      // ※ tags-splitモードの場合、このファイル名自体は生成されず、
      // このパスを基準にタグごとのディレクトリ(default/など)が作成されます
      target: './src/gen/api.ts',
      schemas: './src/gen/model',
      client: 'react-query',
      baseUrl: 'http://localhost:3000', // APIのベースURL
      mock: true, 
    },
  },
});