import Image from 'next/image';
import { ShieldCheck, FileCheck, Users, BookOpen, Clock, Award } from 'lucide-react';

export default function Safety() {
  const safetyItems = [
    {
      icon: ShieldCheck,
      title: '设备安全检查',
      description: '每日作业前对所有安全装备进行严格检查，确保设备完好无损。'
    },
    {
      icon: FileCheck,
      title: '作业方案审批',
      description: '每个项目制定专项作业方案，经安全部门严格审批后方可实施。'
    },
    {
      icon: Users,
      title: '双人作业制度',
      description: '严格执行双人作业制，高空作业人员与地面监护人员实时联动。'
    },
    {
      icon: BookOpen,
      title: '定期安全培训',
      description: '每月开展安全培训和应急演练，持续强化团队安全意识。'
    },
    {
      icon: Clock,
      title: '实时天气监测',
      description: '作业期间实时监测天气情况，恶劣天气立即停止作业。'
    },
    {
      icon: Award,
      title: '国际安全认证',
      description: '通过ISO 9001、OHSAS 18001等多项国际安全管理体系认证。'
    },
  ];

  const certifications = [
    'ISO 9001 质量管理认证',
    'OHSAS 18001 职业健康认证',
    '中国高空作业协会会员',
    '安全生产标准化一级企业',
  ];

  return (
    <section id="safety" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-secondary-900" />
      <div className="absolute right-0 top-0 h-full w-1/2 opacity-10">
        <Image
          src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=safety%20first%20industrial%20climbing%20protection%20gear%20professional%20equipment&image_size=portrait_4_3"
          alt="安全背景"
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-400">
            安全保障
          </span>
          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            安全是我们的生命线
          </h2>
          <p className="mt-4 text-lg text-secondary-300">
            15年零事故，建立完善的安全管理体系
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {safetyItems.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm transition-all hover:bg-white/10"
            >
              <div className="inline-flex rounded-full bg-primary-500/20 p-3 text-primary-400">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-secondary-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-white/5 p-8 backdrop-blur-sm">
          <h3 className="text-center text-xl font-semibold text-white">
            权威认证
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-full border border-primary-500/30 bg-primary-500/10 px-4 py-2 text-primary-300"
              >
                <Award className="h-4 w-4" />
                <span className="text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
