import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, Award, Users } from 'lucide-react';

export default function Hero() {
  const stats = [
    { icon: Shield, value: '15年', label: '零事故经验' },
    { icon: Award, value: 'ISO认证', label: '国际安全标准' },
    { icon: Users, value: '50+', label: '专业技术团队' },
  ];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20industrial%20climber%20abseiling%20high%20rise%20building%20window%20cleaning%20safety%20gear%20professional%20team&image_size=landscape_16_9"
          alt="工业攀爬作业"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary-900/80 to-secondary-900/40" />
      </div>

      <div className="container-custom relative z-10 flex min-h-screen items-center">
        <div className="max-w-2xl pt-20">
          <span className="inline-block rounded-full bg-primary-500/20 px-4 py-2 text-sm font-medium text-primary-300 backdrop-blur-sm">
            🏆 中国高空作业协会认证单位
          </span>
          
          <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            专业工业攀爬服务
            <br />
            <span className="text-primary-400">安全 · 高效 · 可靠</span>
          </h1>
          
          <p className="mt-6 text-lg text-secondary-200">
            15年专注高空作业服务，为商业建筑、工业设施提供专业的外墙清洁、
            建筑维护、设备安装等全方位解决方案。
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#contact" className="btn-primary gap-2">
              获取免费报价
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="#services" className="btn-secondary border-white text-white hover:bg-white/10">
              了解服务项目
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="mx-auto h-8 w-8 text-primary-400" />
                <div className="mt-2 text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-secondary-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
