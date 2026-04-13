import Link from 'next/link';
import { Mountain, Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary-900 text-white">
      <div className="container-custom py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Mountain className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold">巅峰工业攀爬</span>
            </div>
            <p className="text-sm text-secondary-300">
              专业高空作业解决方案提供商，15年行业经验，安全可靠。
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">快速链接</h3>
            <ul className="space-y-2">
              {['关于我们', '服务项目', '安全规程', '客户案例'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-secondary-300 transition-colors hover:text-primary-400">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">联系方式</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-secondary-300">
                <Phone className="h-4 w-4 text-primary-400" />
                400-888-8888
              </li>
              <li className="flex items-center gap-3 text-sm text-secondary-300">
                <Mail className="h-4 w-4 text-primary-400" />
                info@peakclimb.cn
              </li>
              <li className="flex items-start gap-3 text-sm text-secondary-300">
                <MapPin className="mt-0.5 h-4 w-4 text-primary-400" />
                上海市浦东新区世纪大道100号
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">服务时间</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-secondary-300">
                <Clock className="h-4 w-4 text-primary-400" />
                周一至周五: 8:00 - 18:00
              </li>
              <li className="flex items-center gap-3 text-sm text-secondary-300">
                <Clock className="h-4 w-4 text-primary-400" />
                周六: 9:00 - 16:00
              </li>
              <li className="text-sm text-secondary-300">
                紧急服务: 24小时在线
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-secondary-800 pt-8 text-center">
          <p className="text-sm text-secondary-400">
            © 2024 巅峰工业攀爬. 保留所有权利. | 沪ICP备12345678号
          </p>
        </div>
      </div>
    </footer>
  );
}
