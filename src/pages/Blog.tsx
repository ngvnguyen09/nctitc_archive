
import { SideNavBar } from '../components/SideNavBar';

export function Blog() {
  const links = [
    { label: 'Tin tức', icon: 'article', to: '/blog', isActive: true },
    { label: 'Hướng dẫn', icon: 'terminal', to: '/blog/tutorials' },
    { label: 'Dự án', icon: 'architecture', to: '/blog/projects' },
    { label: 'Sự kiện', icon: 'event', to: '/blog/events' }
  ];

  const bottomLinks = [
    { label: 'Trending', icon: 'trending_up', to: '/blog/trending' },
    { label: 'Settings', icon: 'settings', to: '/blog/settings' }
  ];

  return (
    <div className="flex bg-background min-h-screen">
      <SideNavBar title="The Archive" subtitle="NCTITC Digital Lab" links={links} bottomLinks={bottomLinks} />

      <main className="flex-1 lg:ml-64 p-8 relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-tertiary/5 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[20%] w-[30vw] h-[30vw] bg-primary/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10 space-y-16 pt-24">
          {/* Hero Feature */}
          <section className="relative rounded-xl overflow-hidden bg-surface-container-low/60 backdrop-blur-xl border border-outline-variant/20 group hover:-translate-y-1 transition-transform duration-300 shadow-sm">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="p-10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-tertiary/10 text-tertiary font-headline text-xs tracking-wider rounded-sm uppercase">Nổi bật</span>
                  <span className="text-on-surface-variant text-sm">12 Phút trước</span>
                </div>
                <h1 className="font-headline text-4xl lg:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent leading-tight">
                  Tương Lai Của Trí Tuệ Nhân Tạo Trong Phân Tích Dữ Liệu
                </h1>
                <p className="text-on-surface-variant text-lg leading-relaxed">
                  Khám phá cách các thuật toán deep learning đang thay đổi cách chúng ta trích xuất thông tin từ các tập dữ liệu khổng lồ.
                </p>
                <div className="mt-4">
                  <button className="inline-flex items-center gap-2 text-tertiary hover:text-primary transition-colors font-medium">
                    Đọc tiếp <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="h-full min-h-[400px] relative">
                <img
                  alt="Featured post image"
                  className="absolute inset-0 w-full h-full object-cover md:rounded-r-xl opacity-80 mix-blend-luminosity group-hover:mix-blend-normal transition-all duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3rvq4rZQCETvMlRiHpaYTLIu4EXjw_s4KOljSimFjxkZ-FGfW-Tb4Pup8j2qUHB2q3mNzHhjbiAkHKhwgTl1znIxOo-dTYanPwoHvg7pQYIpJqyjHkCWkDD9uF-ynhRknKLb0LW4JnLjh3J5_m89Tv3Zpk4zfh9T_Imil4RXhB7qyZb3LDS7GMChdE9sMytmLSOQIR5M_icbEY0mp-TdHdm5lvI-Czli23wfTGk3aCfZiuIgy3iOA3DjdXQPG9hr14t_H7LzuIPU"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-surface-container-low/90 to-transparent md:hidden"></div>
              </div>
            </div>
          </section>

          {/* Bento Grid */}
          <section>
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-headline text-2xl font-bold text-on-surface tracking-tight">Tin Tức Mới Nhất</h2>
                <p className="text-on-surface-variant text-sm mt-1">Cập nhật công nghệ liên tục từ NCTITC</p>
              </div>
              <button className="text-tertiary hover:text-primary transition-colors text-sm font-medium hidden md:block">Xem tất cả</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-surface-container-low rounded-xl p-6 group hover:bg-surface-bright hover:translate-x-[2px] transition-all duration-300 border border-transparent hover:border-outline-variant/20 flex flex-col justify-between h-full shadow-sm">
                <div>
                  <div className="text-xs text-primary mb-3 font-medium tracking-wide">TUTORIAL</div>
                  <h3 className="font-headline text-xl font-semibold mb-3 leading-snug group-hover:text-tertiary transition-colors">Thiết lập Môi trường Dev Container với Docker</h3>
                  <p className="text-on-surface-variant text-sm line-clamp-3">Hướng dẫn chi tiết cách cấu hình Docker cho dự án phát triển web đảm bảo tính nhất quán trên mọi máy.</p>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs text-outline">
                  <span>Bởi Minh Trí</span>
                  <span>2 ngày trước</span>
                </div>
              </article>
            </div>
          </section>

          {/* Code Snippet Section */}
          <section className="bg-surface-container-lowest rounded-xl p-8 border border-outline-variant/15 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1 flex flex-col justify-center">
                <h2 className="font-headline text-2xl font-bold text-on-surface tracking-tight mb-4">Mã Nguồn Mở</h2>
                <p className="text-on-surface-variant text-sm mb-6">Đóng góp vào các dự án cộng đồng của NCTITC qua GitHub. Khám phá các repository đang hot.</p>
                <button className="bg-surface-container-highest text-tertiary border border-outline-variant/30 px-6 py-2 rounded-sm font-medium hover:bg-surface-bright transition-colors w-max flex items-center gap-2">
                  Khám phá repo <span className="material-symbols-outlined text-sm">open_in_new</span>
                </button>
              </div>
              <div className="md:col-span-2">
                <div className="bg-surface rounded-xl p-4 font-mono text-sm border border-outline-variant/20 text-on-surface-variant">
                  <div className="flex items-center gap-2 mb-3 border-b border-outline-variant/20 pb-2">
                    <div className="w-3 h-3 rounded-full bg-error"></div>
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                    <div className="w-3 h-3 rounded-full bg-tertiary"></div>
                    <span className="ml-2 text-xs text-outline">nctitc-core/init.sh</span>
                  </div>
                  <pre className="whitespace-pre-wrap"><code className="text-secondary">
#!/bin/bash
echo "Initializing Neural Conduit..."
git clone https://github.com/nctitc/neural-conduit.git
cd neural-conduit
npm install
npm run dev -- --dark-mode
echo "System online."
                  </code></pre>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
