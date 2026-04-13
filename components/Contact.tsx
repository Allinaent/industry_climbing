'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactInfo = [
    { icon: Phone, title: '服务热线', content: '400-888-8888' },
    { icon: Mail, title: '电子邮箱', content: 'info@peakclimb.cn' },
    { icon: MapPin, title: '公司地址', content: '上海市浦东新区世纪大道100号' },
    { icon: Clock, title: '服务时间', content: '周一至周日 8:00-20:00' },
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary-600">
            联系我们
          </span>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            获取免费咨询报价
          </h2>
          <p className="mt-4 text-lg text-secondary-600">
            留下您的信息，我们的专业顾问将在24小时内与您联系
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">联系方式</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="rounded-full bg-primary-100 p-3 text-primary-600">
                    <info.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">
                      {info.title}
                    </h4>
                    <p className="text-secondary-600">{info.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-primary-50 p-6">
              <h4 className="font-semibold text-primary-800">
                🎁 新客户专享优惠
              </h4>
              <p className="mt-2 text-primary-700">
                首次合作客户可享受8.5折优惠，并赠送一次免费外墙安全检测！
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-secondary-50 p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <div className="rounded-full bg-green-100 p-4 text-green-600">
                  <Send className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-secondary-900">
                  提交成功！
                </h3>
                <p className="mt-2 text-secondary-600">
                  感谢您的咨询，我们将尽快与您联系。
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700">
                      姓名 *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="mt-2 w-full rounded-lg border border-secondary-200 bg-white px-4 py-3 text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      placeholder="请输入您的姓名"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700">
                      电话 *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="mt-2 w-full rounded-lg border border-secondary-200 bg-white px-4 py-3 text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      placeholder="请输入联系电话"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700">
                    邮箱
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="mt-2 w-full rounded-lg border border-secondary-200 bg-white px-4 py-3 text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    placeholder="请输入电子邮箱"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700">
                    服务类型
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="mt-2 w-full rounded-lg border border-secondary-200 bg-white px-4 py-3 text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  >
                    <option value="">请选择服务类型</option>
                    <option value="window">外墙玻璃清洁</option>
                    <option value="maintenance">建筑外墙维护</option>
                    <option value="painting">外墙涂装翻新</option>
                    <option value="equipment">工业设备安装</option>
                    <option value="lighting">照明系统安装</option>
                    <option value="wind">风电设施维护</option>
                    <option value="other">其他服务</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-secondary-700">
                    项目说明
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="mt-2 w-full rounded-lg border border-secondary-200 bg-white px-4 py-3 text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    placeholder="请简要描述您的项目需求..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full gap-2">
                  <Send className="h-5 w-5" />
                  提交咨询
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
