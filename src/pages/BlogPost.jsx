
import React, { useState, useEffect } from 'react';
import { BlogPost } from '@/api/entities';
import { User } from '@/api/entities';
import { Link, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Calendar, Share2, Edit, Instagram, MessageSquare } from 'lucide-react';

import ContentParser from '../components/blog/ContentParser';
import SpotifyPlayer from '../components/blog/SpotifyPlayer';

const categoryColors = {
  meditacao: "bg-purple-100 text-purple-800",
  "alta-performance": "bg-blue-100 text-blue-800",
  espiritualidade: "bg-amber-100 text-amber-800",
  mindfulness: "bg-green-100 text-green-800",
  transformacao: "bg-pink-100 text-pink-800",
  reflexoes: "bg-gray-100 text-gray-800"
};

const categoryLabels = {
  meditacao: "Meditação",
  "alta-performance": "Alta Performance",
  espiritualidade: "Espiritualidade",
  mindfulness: "Mindfulness",
  transformacao: "Transformação",
  reflexoes: "Reflexões"
};

export default function BlogPostPage() {
  const [user, setUser] = useState(null);
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get('slug');

  useEffect(() => {
    const loadData = async () => {
      // Scroll para o topo quando carregar o post
      window.scrollTo(0, 0);
      
      if (!slug) {
        navigate(createPageUrl('Blog'));
        return;
      }

      try {
        setUser(await User.me());
      } catch (error) {
        setUser(null);
      }

      try {
        const posts = await BlogPost.filter({ slug, is_published: true });
        if (posts.length === 0) {
          navigate(createPageUrl('Blog'));
          return;
        }

        const currentPost = posts[0];
        setPost(currentPost);

        // Buscar posts relacionados da mesma categoria
        const related = await BlogPost.filter({
          category: currentPost.category,
          is_published: true
        }, '-published_date', 3);

        // Remover o post atual dos relacionados
        const filteredRelated = related.filter((p) => p.id !== currentPost.id);
        setRelatedPosts(filteredRelated.slice(0, 2));

      } catch (error) {
        console.error('Erro ao carregar post:', error);
        navigate(createPageUrl('Blog'));
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [slug, navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.subtitle,
        url: window.location.href
      });
    } else {
      // Fallback: copiar URL
      navigator.clipboard.writeText(window.location.href);
      alert('Link copiado para a área de transferência!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7]">
        <div className="pixel-font text-2xl text-gray-800 animate-pulse">CARREGANDO ARTIGO...</div>
      </div>);

  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7]">
        <div className="text-center">
          <h2 className="text-4xl magazine-title text-gray-800 mb-4">Artigo não encontrado</h2>
          <Link to={createPageUrl('Blog')}>
            <Button className="bg-gray-800 text-white hover:bg-gray-700 rounded-none">
              Voltar ao Blog
            </Button>
          </Link>
        </div>
      </div>);

  }

  return (
    <div className="bg-[#F7F7F7] min-h-screen">
      {/* Hero Section do Post */}
      <section className="relative overflow-hidden">
        {post.featured_image_url &&
        <>
            <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${post.featured_image_url})` }} />

            <div className="absolute inset-0 bg-gradient-to-b from-[#F7F7F7] via-[#F7F7F7]/80 to-[#F7F7F7]" />
          </>
        }
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between mb-8">
            <Link to={createPageUrl('Blog')}>
              <Button variant="outline" className="rounded-none border-gray-800 hover:bg-gray-800 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar ao Blog
              </Button>
            </Link>

            {user?.role === 'admin' &&
            <Link to={createPageUrl(`EditBlogPost?id=${post.id}`)}>
                <Button variant="outline" className="rounded-none">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar
                </Button>
              </Link>
            }
          </div>

          <div className="text-center">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 ${categoryColors[post.category]}`}>
              {categoryLabels[post.category]}
            </span>
            
            <h1 className="text-4xl md:text-6xl font-bold magazine-title text-[#1A1A1A] mb-6 leading-tight">
              {post.title}
            </h1>
            
            {post.subtitle &&
            <p className="text-xl md:text-2xl body-text text-gray-700 mb-8 leading-relaxed">
                {post.subtitle}
              </p>
            }

            <div className="flex items-center justify-center gap-6 body-text text-gray-600 mb-8">
              {post.reading_time_minutes &&
              <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{post.reading_time_minutes} min de leitura</span>
                </div>
              }
              {post.published_date &&
              <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(post.published_date).toLocaleDateString('pt-BR')}</span>
                </div>
              }
              <button
                onClick={handleShare}
                className="flex items-center gap-2 hover:text-gray-800 transition-colors">

                <Share2 className="w-5 h-5" />
                <span>Compartilhar</span>
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Imagem em Destaque */}
      {post.featured_image_url &&
      <section className="py-8">
          <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

            <img
            src={post.featured_image_url}
            alt={post.title}
            className="w-full h-96 md:h-[500px] object-cover rounded-2xl shadow-xl" />

          </motion.div>
        </section>
      }

      {/* Conteúdo do Post - ATUALIZADO COM PARSER VISUAL */}
      <section className="pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Spotify Player no início - FORA da div principal */}
          <div className="mb-8">
            <SpotifyPlayer
              spotifyUrl="https://open.spotify.com/show/your-podcast-id" // Placeholder URL, replace with actual show ID
              episodeTitle="Ouça este artigo em formato podcast" />

          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Elementos decorativos */}
            <div className="absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 border-amber-400"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 border-gray-800"></div>
            {/* You might need to define 'grid-background' in your CSS if it's not a Tailwind utility */}
            {/* Example CSS for grid-background (add to your global CSS file if needed): 
                  .grid-background {
                      background-image: linear-gradient(to right, #f0f0f0 1px, transparent 1px), linear-gradient(to bottom, #f0f0f0 1px, transparent 1px);
                      background-size: 20px 20px;
                  }
               */}
            <div className="absolute inset-0 grid-background opacity-5"></div>
            
            {/* Conteúdo processado com componentes visuais */}
            <div className="relative z-10">
              <ContentParser
                content={post.content}
                spotifyUrl={null} // Não renderizar players internamente, serão externos
              />
            </div>
          </div>

          {/* Spotify Player no final - FORA da div principal */}
          <div className="mt-8">
            <SpotifyPlayer
              spotifyUrl="https://open.spotify.com/show/your-podcast-id" // Placeholder URL, replace with actual show ID
              episodeTitle="Gostou? Continue ouvindo outros episódios" />

          </div>
        </motion.div>
      </section>

      {/* Tags */}
      {post.tags && post.tags.length > 0 &&
      <section className="py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg magazine-title text-gray-800 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) =>
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm body-text">

                    #{tag}
                  </span>
              )}
              </div>
            </div>
          </div>
        </section>
      }

      {/* Posts Relacionados */}
      {relatedPosts.length > 0 &&
      <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>

              <h2 className="text-3xl md:text-4xl font-bold magazine-title text-[#1A1A1A] mb-12 text-center">
                Artigos Relacionados
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                {relatedPosts.map((relatedPost, index) =>
              <motion.div
                key={relatedPost.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}>

                    <Link to={createPageUrl(`BlogPost?slug=${relatedPost.slug}`)}>
                      <article className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                        {relatedPost.featured_image_url &&
                    <div className="relative h-48 overflow-hidden">
                            <img
                        src={relatedPost.featured_image_url}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />

                          </div>
                    }
                        
                        <div className="p-6">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 ${categoryColors[relatedPost.category]}`}>
                            {categoryLabels[relatedPost.category]}
                          </span>
                          
                          <h3 className="text-xl font-bold magazine-title text-[#1A1A1A] mb-2 group-hover:text-gray-700 transition-colors">
                            {relatedPost.title}
                          </h3>
                          
                          {relatedPost.subtitle &&
                      <p className="body-text text-gray-600 line-clamp-2">
                              {relatedPost.subtitle}
                            </p>
                      }
                        </div>
                      </article>
                    </Link>
                  </motion.div>
              )}
              </div>
            </motion.div>
          </div>
        </section>
      }

      {/* CTA Final */}
      <section className="py-20 bg-[#F7F7F7]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          <h2 className="text-4xl md:text-5xl font-bold magazine-title text-[#1A1A1A] mb-6">
            Transforme teoria em prática
          </h2>
          <p className="text-xl body-text text-gray-700 mb-8">
            Se este conteúdo ressoou com você, imagine o que uma mentoria completa pode fazer pela sua vida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('Ponte')}>
              <Button size="lg" className="bg-gray-800 text-white hover:bg-gray-700 rounded-none px-8 py-6 text-lg pixel-font">
                AULA GRATUITA
              </Button>
            </Link>
            <Link to={createPageUrl('Sales')}>
              <Button size="lg" variant="outline" className="border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white rounded-none px-8 py-6 text-lg pixel-font">
                CONHECER MENTORIA
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>);

}
