import React, { useState } from 'react'

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Áo thun oversized TikTok',
    price: '199.000₫',
    img: 'https://images.unsplash.com/photo-1520975913714-8a6b5a2b4a2e?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=5b7f3f0f6d3f6b6f7d8b9c0a1b2c3d4e',
    tiktok: 'https://www.tiktok.com/@yourshop/video/000000000000000001'
  },
  {
    id: 2,
    name: 'Váy ngắn nữ tính TikTok',
    price: '349.000₫',
    img: 'https://images.unsplash.com/photo-1520975698516-85b6f4f0b7c8?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=8e6c1a0f4b5c6d7e8f9a0b1c2d3e4f5a',
    tiktok: 'https://www.tiktok.com/@yourshop/video/000000000000000002'
  },
  {
    id: 3,
    name: 'Quần jean ống rộng',
    price: '499.000₫',
    img: 'https://images.unsplash.com/photo-1519741490417-22f6d3c8c3c3?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d',
    tiktok: 'https://www.tiktok.com/@yourshop/video/000000000000000003'
  },
  {
    id: 4,
    name: 'Áo khoác nhẹ mùa thu',
    price: '399.000₫',
    img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=abc123abc123abc123abc123abc123ab',
    tiktok: 'https://www.tiktok.com/@yourshop/video/000000000000000004'
  },
  {
    id: 5,
    name: 'Set váy + áo đi chơi',
    price: '549.000₫',
    img: 'https://images.unsplash.com/photo-1495121605193-b116b5b09f35?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=def456def456def456def456def456de',
    tiktok: 'https://www.tiktok.com/@yourshop/video/000000000000000005'
  }
]

export default function App() {
  const [query, setQuery] = useState('')
  const products = SAMPLE_PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-indigo-500 rounded-md flex items-center justify-center text-white font-bold">TT</div>
            <div>
              <h1 className="text-lg font-semibold">Shop Thời Trang TikTok</h1>
              <p className="text-xs text-gray-500">Chuyên đồ thời trang TikTok trend – giá rẻ, phong cách trẻ trung</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <input
              placeholder="Tìm kiếm..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="px-3 py-2 border rounded-md text-sm"
            />
            <a href="#" className="px-3 py-2 bg-black text-white rounded-md text-sm">TikTok</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Bộ sưu tập Xu hướng TikTok</h2>
            <p className="text-gray-600 mb-6">Các sản phẩm nổi bật được tuyển chọn theo xu hướng TikTok. Bấm vào \"Mua trên TikTok\" để chuyển sang trang TikTok Shop.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {products.map(p => (
                <article key={p.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                  <img src={p.img} alt={p.name} className="w-full h-56 object-cover" />
                  <div className="p-4">
                    <h3 className="font-medium">{p.name}</h3>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="text-lg font-semibold">{p.price}</div>
                      <div className="flex gap-2">
                        <a href={p.tiktok} target="_blank" rel="noreferrer" className="px-3 py-2 text-sm border rounded-md hover:bg-black hover:text-white">Mua trên TikTok</a>
                        <button className="px-3 py-2 text-sm bg-gray-100 rounded-md">Yêu thích</button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-gray-500">Mô tả ngắn: Chất liệu thoáng mát, phù hợp phong cách trẻ.</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <aside className="bg-white rounded-lg shadow-sm p-4">
            <h4 className="font-semibold mb-3">Lọc & Thông tin</h4>
            <div className="text-sm text-gray-600 mb-3">Danh mục: Thời trang nữ, Nam, Set đồ</div>
            <div className="text-sm text-gray-600">Hỗ trợ mua trên TikTok Shop và hướng dẫn thanh toán.</div>
          </aside>
        </section>

        <section className="mt-10">
          <h3 className="text-xl font-semibold mb-3">Liên hệ</h3>
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <p className="text-sm text-gray-600">TikTok: <a href="#" className="text-indigo-600">@yourshop</a></p>
            <p className="text-sm text-gray-600">Email: hello@yourshop.com</p>
            <p className="text-sm text-gray-600">SĐT / Zalo: 0123 456 789</p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-6 mt-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          © {new Date().getFullYear()} Shop Thời Trang TikTok. All rights reserved.
        </div>
      </footer>
    </div>
  )
}