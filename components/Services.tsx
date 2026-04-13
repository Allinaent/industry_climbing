import Image from 'next/image';
import { Layers, Wrench, Paintbrush, HardHat, Cable, Wind } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Layers,
      title: '外墙玻璃清洁',
      description: '采用专业高空作业技术，对高层建筑外墙玻璃进行深度清洁，恢复建筑通透亮丽外观。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20window%20cleaning%20high%20rise%20building%20worker%20abseiling%20safety%20harness&image_size=square'
    },
    {
      icon: Wrench,
      title: '建筑外墙维护',
      description: '定期检查和维护建筑外墙，包括裂缝修补、防水处理、涂层翻新等，延长建筑使用寿命。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=building%20facade%20maintenance%20repair%20worker%20industrial%20climbing%20professional%20work&image_size=square'
    },
    {
      icon: Paintbrush,
      title: '外墙涂装翻新',
      description: '使用环保耐久涂料，为建筑外墙进行专业涂装，提升建筑美观度和保护性能。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=painting%20building%20facade%20worker%20high%20rise%20professional%20painting%20service&image_size=square'
    },
    {
      icon: HardHat,
      title: '工业设备安装',
      description: '高空工业设备、广告牌、标识系统的专业安装与维护，确保施工安全和质量。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=industrial%20equipment%20installation%20high%20altitude%20worker%20safety%20gear%20professional&image_size=square'
    },
    {
      icon: Cable,
      title: '照明系统安装',
      description: '建筑泛光照明、景观照明、LED显示屏的高空安装调试服务。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lighting%20installation%20high%20rise%20building%20electrician%20worker%20professional%20service&image_size=square'
    },
    {
      icon: Wind,
      title: '风电设施维护',
      description: '风力发电机塔筒清洁、叶片检查与维护，专业风电高空作业服务。',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wind%20turbine%20maintenance%20worker%20climbing%20renewable%20energy%20service&image_size=square'
    },
  ];

  return (
    <section id="services" className="section-padding bg-secondary-50">
      <div className="container-custom">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-600">
            服务项目
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            全方位高空作业解决方案
          </h2>
          <p className="mt-4 text-lg text-secondary-600">
            为各类建筑和工业设施提供专业的高空作业服务
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary-900/60 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-full bg-primary-600 p-3 text-white">
                  <service.icon className="h-6 w-6" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-secondary-600">{service.description}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center text-sm font-semibold text-primary-600 transition-colors hover:text-primary-700"
                >
                  了解详情 →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
