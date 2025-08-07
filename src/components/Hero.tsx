import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageSquare, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      <div className="absolute inset-0 bg-gradient-radial from-blue-100/20 via-transparent to-transparent dark:from-blue-900/20"></div>
      
      <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="inline-flex items-center px-4 py-2 rounded-full glass text-sm font-semibold text-blue-600 dark:text-blue-400 mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              次世代AIテクノロジー
            </span>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              AIが変える
              <span className="gradient-text"> カスタマーサポート</span>
              の未来
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              24時間365日、即座に対応。人間のような自然な会話で、
              お客様の満足度を飛躍的に向上させます。
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <button className="btn-primary flex items-center justify-center group">
              無料デモを始める
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary">
              資料ダウンロード
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            <div className="glass p-6 rounded-xl dark:bg-gray-800/50 dark:border-gray-700">
              <MessageSquare className="w-10 h-10 text-blue-600 dark:text-blue-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">99.9% 応答率</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">すべての問い合わせに即座に対応</p>
            </div>
            
            <div className="glass p-6 rounded-xl dark:bg-gray-800/50 dark:border-gray-700">
              <Zap className="w-10 h-10 text-purple-600 dark:text-purple-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">0.1秒 レスポンス</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">超高速で自然な会話を実現</p>
            </div>
            
            <div className="glass p-6 rounded-xl dark:bg-gray-800/50 dark:border-gray-700">
              <Sparkles className="w-10 h-10 text-green-600 dark:text-green-400 mb-3 mx-auto" />
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">95% 満足度</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">導入企業の顧客満足度が大幅向上</p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700"></div>
    </section>
  );
};

export default Hero;