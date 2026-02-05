  'use client' // フックを使うので必須

  import { useGetUsersId } from '@/gen/default/default' // 自動生成されたフック

  export default function Home() {
    // バックエンドの仕様書から生成されたフックを利用
    // ID '123' のユーザーを取得
    const { data, isLoading, error } = useGetUsersId('123')

    if (isLoading) return <div className="p-10">Loading...</div>
    if (error) return <div className="p-10 text-red-500">Error: {error.message}</div>

    return (
      <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <div className="z-10 max-w-5xl w-full font-mono text-sm">
          <h1 className="text-4xl font-bold mb-8">Hono x Orval Demo</h1>

          <div className="border p-6 rounded-lg shadow-md bg-white text-black">
            <h2 className="text-2xl mb-4 font-bold">User Profile</h2>
            <ul className="space-y-2 text-lg text-black">
              <li><strong>ID:</strong> {data?.data?.id || ''}</li>
              <li><strong>Name:</strong> {data?.data?.name || ''}</li>
              <li><strong>Age:</strong> {data?.data?.age || ''}</li>
            </ul>
          </div>
        </div>
      </main>
    )
  }