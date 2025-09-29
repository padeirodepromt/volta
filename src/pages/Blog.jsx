import React, { useState, useEffect } from 'react';
import { BlogPost } from '@/api/entities';
import { User } from '@/api/entities';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { Search, Clock, Calendar, Eye, Edit, Plus } from 'lucide-react';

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

export default function BlogPage() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setUser(await User.me());
      } catch (error) {
        setUser(null);
      }
      
      const fetchedPosts = await BlogPost.filter({ is_published: true }, '-published_date');
      setPosts(fetchedPosts);
      setFilteredPosts(fetchedPosts);
      setLoading(false);
    };
    loadData();
  }, []);

  useEffect(() => {
    let filtered = posts;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.subtitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredPosts(filtered);
  }, [posts, selectedCategory, searchTerm]);

  const featuredPost = posts.find(post => post.is_featured);
  const regularPosts = filteredPosts.filter(post => !post.is_featured);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7]">
        <div className="pixel-font text-2xl text-gray-800 animate-pulse">CARREGANDO BLOG...</div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F7F7] min-h-screen">
      {/* Hero Section com visual aprimorado */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold magazine-title text-[#1A1A1A] mb-6">
            <span className="text-[#FFC700] tracking-[0.1em] pixel-font">VOLTA</span> Blog
          </h1>
          <p className="text-xl md:text-2xl body-text text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Reflexões, práticas e insights para aprofundar sua jornada de transformação através da meditação consciente.
          </p>

          {user?.role === 'admin' && (
            <div className="mt-8">
              <Link to={createPageUrl('EditBlogPost?isNew=true')}>
                <Button className="bg-[#1A1A1A] hover:bg-gray-800 text-white rounded-none pixel-font">
                  <Plus className="w-4 h-4 mr-2" />
                  NOVO POST
                </Button>
              </Link>
            </div>
          )}
        </motion.div>
      </section>

      {/* Post em Destaque */}
      {featuredPost && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Link to={createPageUrl(`BlogPost?slug=${featuredPost.slug}`)}>
                <div className="group relative bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500">
                  {featuredPost.featured_image_url && (
                    <div className="relative h-80 md:h-96 overflow-hidden">
                      <img 
                        src={featuredPost.featured_image_url}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 right-6 text-white">
                        <div className="flex items-center gap-4 mb-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[featuredPost.category]}`}>
                            {categoryLabels[featuredPost.category]}
                          </span>
                          <span className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold pixel-font">
                            DESTAQUE
                          </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold magazine-title mb-3">
                          {featuredPost.title}
                        </h2>
                        <p className="body-text text-lg opacity-90 line-clamp-2">
                          {featuredPost.subtitle}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Filtros e Busca */}
      <section className="py-8 border-y border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Busca */}
            <div className="relative flex-grow max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Buscar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 rounded-none border-gray-300 focus:border-gray-500"
              />
            </div>
            
            {/* Categorias */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === 'all' 
                    ? 'bg-[#1A1A1A] text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Todos
              </button>
              {Object.entries(categoryLabels).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === key 
                      ? 'bg-[#1A1A1A] text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {regularPosts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group"
                >
                  <Link to={createPageUrl(`BlogPost?slug=${post.slug}`)}>
                    <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                      {post.featured_image_url && (
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={post.featured_image_url}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-4 left-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[post.category]}`}>
                              {categoryLabels[post.category]}
                            </span>
                          </div>
                        </div>
                      )}
                      
                      <div className="p-6">
                        <h3 className="text-xl font-bold magazine-title text-[#1A1A1A] mb-3 group-hover:text-gray-700 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        
                        {post.subtitle && (
                          <p className="body-text text-gray-600 mb-4 line-clamp-3">
                            {post.subtitle}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between text-sm text-gray-500 body-text">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{post.reading_time_minutes} min</span>
                            </div>
                            {post.published_date && (
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                <span>{new Date(post.published_date).toLocaleDateString('pt-BR')}</span>
                              </div>
                            )}
                          </div>
                          
                          {user?.role === 'admin' && (
                            <Link 
                              to={createPageUrl(`EditBlogPost?id=${post.id}`)}
                              onClick={(e) => e.stopPropagation()}
                              className="text-gray-400 hover:text-gray-600"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                          )}
                        </div>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-2xl magazine-title text-gray-800 mb-4">Nenhum artigo encontrado</h3>
              <p className="body-text text-gray-600">Tente ajustar sua busca ou categoria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold magazine-title text-[#1A1A1A] mb-6">
              Pronto para sua jornada de transformação?
            </h2>
            <p className="text-xl body-text text-gray-700 mb-8">
              Descubra como a meditação pode ser a ferramenta mais poderosa para sua clareza e alta performance.
            </p>
            <Link to={createPageUrl('Sales')}>
              <Button size="lg" className="bg-[#FFC700] text-gray-900 hover:bg-yellow-400 rounded-none px-10 py-6 text-lg pixel-font">
                CONHEÇA A MENTORIA VOLTA
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}