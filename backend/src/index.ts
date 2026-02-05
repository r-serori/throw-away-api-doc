import { serve } from '@hono/node-server'
import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi'
import { swaggerUI } from '@hono/swagger-ui' // 追加
import { cors } from 'hono/cors'

// 通常のHonoではなく、OpenAPI機能付きのHonoインスタンスを作成
const app = new OpenAPIHono()

// フロントエンド(http://localhost:3000等)からのアクセスを許可
// ※実務では origin: 'http://localhost:3000' のように厳密に指定します
app.use('/*', cors())

// --- 1. スキーマ定義 (Zod) ---
// ここで定義した型が、そのままOpenAPIのドキュメントとTSの型になります
const UserSchema = z.object({
  id: z.string().openapi({ example: '123' }),
  name: z.string().openapi({ example: 'John Doe' }),
  age: z.number().openapi({ example: '42' }),
})

// --- 2. ルート定義 ---
// リクエストとレスポンスの形式を厳密に定義します
const route = createRoute({
  method: 'get',
  path: '/users/{id}',
  request: {
    params: z.object({
      id: z.string().min(1).openapi({ param: { name: 'id', in: 'path' }, example: '123' }),
    }),
  },
  responses: {
    200: {
      content: {
        'application/json': {
          schema: UserSchema,
        },
      },
      description: 'ユーザー情報を取得',
    },
  },
})

// --- 3. 実装 ---
// 定義したルートに基づいて処理を書きます
app.openapi(route, (c) => {
  const { id } = c.req.valid('param')

  // 本来はDBから取得しますが、今回はダミーデータを返します
  return c.json({
    id,
    name: 'Generated User',
    age: 25,
  })
})

// --- 4. OpenAPIドキュメントの配信 ---
// /doc にアクセスするとOpenAPIのJSONが返るように設定
app.doc('/doc', {
  openapi: '3.0.0',
  info: {
    version: '1.0.0',
    title: 'My API',
  },
})

// Swagger UIの表示設定（追加）
// /ui にアクセスすると、見やすいドキュメントが表示されます
app.get('/ui', swaggerUI({ url: '/doc' }))

console.log('Server is running on http://localhost:3000')

serve({
  fetch: app.fetch,
  port: 3000,
})