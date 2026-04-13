import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

export default function About() {
  const advantages = [
    '所有技工均持有专业资格认证',
    '严格遵守国际安全作业标准',
    '采用进口高端作业设备',
    '完善的售后服务保障体系',
    '覆盖全国的服务网络',
    '24小时紧急响应机制',
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative h-[500px] overflow-hidden rounded-2xl">
              <Image
                src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20industrial%20climbing%20team%20meeting%20safety%20briefing%20professional%20uniforms%20office%20setting&image_size=portrait_4_3"
                alt="专业团队"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-primary-600 p-6 text-white shadow-xl">
              <div className="text-4xl font-bold">15+</div>
              <div className="text-sm">年行业经验</div>
            </div>
          </div>

          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary-600">
              关于我们
            </span>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              值得信赖的高空作业专家
            </h2>
            <p className="mt-6 text-lg text-secondary-600">
              巅峰工业攀爬成立于2009年，是国内领先的高空作业服务提供商。
              我们专注于为商业地产、工业企业、政府机构提供专业、安全、高效的工业攀爬解决方案。
            </p>
            <p className="mt-4 text-secondary-600">
              我们的团队由经过严格培训的专业技术人员组成，所有作业人员均持有国家认证的高空作业资格证书。
              多年来，我们已成功完成超过1000个大型项目，获得了客户的一致好评。
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {advantages.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-primary-600" />
                  <span className="text-sm text-secondary-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
