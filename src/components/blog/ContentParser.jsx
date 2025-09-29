import React from 'react';
import ReactMarkdown from 'react-markdown';
import { InsightCard, WarningBox, KeyPointCard, GeometricDivider, ProgressIndicator, InlineCallToAction, BackgroundSection } from './VisualBreaks';

export default function ContentParser({ content, spotifyUrl }) {
  if (!content) return null;

  // Função para limpar e converter HTML para markdown
  const cleanHtmlContent = (htmlContent) => {
    if (!htmlContent) return "";
    
    let cleanContent = htmlContent;
    
    // Remove tags HTML comuns e converte para markdown
    cleanContent = cleanContent
      .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '\n\n# $1\n\n')
      .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '\n\n## $1\n\n')
      .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '\n\n### $1\n\n')
      .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
      .replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**')
      .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
      .replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*')
      .replace(/<br\s*\/?>/gi, '\n\n')
      .replace(/<p[^>]*>/gi, '')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<ul[^>]*>/gi, '\n')
      .replace(/<\/ul>/gi, '\n')
      .replace(/<ol[^>]*>/gi, '\n')
      .replace(/<\/ol>/gi, '\n')
      .replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n')
      .replace(/<[^>]+>/g, '') // Remove qualquer tag HTML restante
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\n\n\n+/g, '\n\n') // Remove quebras excessivas
      .trim();
    
    return cleanContent;
  };

  // Parse the content to find special markers and replace them with components
  const parseContent = (text) => {
    const parts = [];
    let currentIndex = 0;
    let partKey = 0;

    // Define patterns for our special markers
    const patterns = [
      { regex: /\[INSIGHT\](.*?)\[\/INSIGHT\]/gs, component: InsightCard },
      { regex: /\[WARNING\](.*?)\[\/WARNING\]/gs, component: WarningBox },
      { regex: /\[KEYPOINT\](.*?)\[\/KEYPOINT\]/gs, component: KeyPointCard },
      { regex: /\[DIVIDER(?::(\w+))?\]/g, component: GeometricDivider },
      { regex: /\[PROGRESS:(\d+)\/(\d+):([^\]]+)\]/g, component: ProgressIndicator },
      { regex: /\[CTA\](.*?)\[\/CTA\]/gs, component: InlineCallToAction },
      { regex: /\[BACKGROUND(?::(\w+))?\](.*?)\[\/BACKGROUND\]/gs, component: BackgroundSection },
    ];

    // Find all matches
    const allMatches = [];
    patterns.forEach(pattern => {
      let match;
      // Reset the lastIndex property of the regex before each new search
      pattern.regex.lastIndex = 0; 
      while ((match = pattern.regex.exec(text)) !== null) {
        allMatches.push({
          ...pattern,
          match,
          start: match.index,
          end: match.index + match[0].length
        });
      }
    });

    // Sort matches by position
    allMatches.sort((a, b) => a.start - b.start);

    // Build the result
    allMatches.forEach(({ component: Component, match }) => {
      // Add text before this match
      if (match.index > currentIndex) {
        const textBefore = text.slice(currentIndex, match.index);
        if (textBefore.trim()) {
          parts.push(
            <div key={partKey++} className="prose prose-lg max-w-none">
              <ReactMarkdown 
                components={{
                  p: ({ children }) => <p className="body-text text-gray-800 leading-relaxed mb-8 text-lg">{children}</p>,
                  h1: ({ children }) => <h1 className="text-4xl md:text-5xl font-bold pixel-font text-[#1A1A1A] mt-12 mb-8 first:mt-0">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-3xl md:text-4xl font-bold pixel-font text-[#1A1A1A] mt-10 mb-6 first:mt-0">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-2xl md:text-3xl font-semibold magazine-title text-[#1A1A1A] mt-8 mb-4 first:mt-0 border-l-4 border-amber-400 pl-4">{children}</h3>,
                  ul: ({ children }) => <ul className="list-disc ml-6 mb-8 space-y-3">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal ml-6 mb-8 space-y-3">{children}</ol>,
                  li: ({ children }) => <li className="body-text text-gray-800 text-lg leading-relaxed">{children}</li>,
                  strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                  em: ({ children }) => <em className="italic text-gray-700">{children}</em>,
                }}
              >
                {cleanHtmlContent(textBefore)}
              </ReactMarkdown>
            </div>
          );
        }
      }

      // Add the component
      if (Component === GeometricDivider) {
        const type = match[1] || 'default';
        parts.push(<Component key={partKey++} type={type} />);
      } else if (Component === ProgressIndicator) {
        const step = parseInt(match[1]);
        const total = parseInt(match[2]);
        const label = match[3];
        parts.push(<Component key={partKey++} step={step} total={total} label={label} />);
      } else if (Component === BackgroundSection) {
        const type = match[1] || 'grid';
        const content = match[2];
        parts.push(
          <Component key={partKey++} type={type}>
            <ReactMarkdown 
              components={{
                p: ({ children }) => <p className="body-text text-gray-800 leading-relaxed mb-4">{children}</p>,
              }}
            >
              {cleanHtmlContent(content)}
            </ReactMarkdown>
          </Component>
        );
      } else {
        const content = match[1];
        parts.push(<Component key={partKey++}>{cleanHtmlContent(content)}</Component>);
      }

      currentIndex = match.index + match[0].length;
    });

    // Add remaining text
    if (currentIndex < text.length) {
      const remainingText = text.slice(currentIndex);
      if (remainingText.trim()) {
        parts.push(
          <div key={partKey++} className="prose prose-lg max-w-none">
            <ReactMarkdown 
              components={{
                p: ({ children }) => <p className="body-text text-gray-800 leading-relaxed mb-8 text-lg">{children}</p>,
                h1: ({ children }) => <h1 className="text-4xl md:text-5xl font-bold pixel-font text-[#1A1A1A] mt-12 mb-8 first:mt-0">{children}</h1>,
                h2: ({ children }) => <h2 className="text-3xl md:text-4xl font-bold pixel-font text-[#1A1A1A] mt-10 mb-6 first:mt-0">{children}</h2>,
                h3: ({ children }) => <h3 className="text-2xl md:text-3xl font-semibold magazine-title text-[#1A1A1A] mt-8 mb-4 first:mt-0 border-l-4 border-amber-400 pl-4">{children}</h3>,
                ul: ({ children }) => <ul className="list-disc ml-6 mb-8 space-y-3">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal ml-6 mb-8 space-y-3">{children}</ol>,
                li: ({ children }) => <li className="body-text text-gray-800 text-lg leading-relaxed">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                em: ({ children }) => <em className="italic text-gray-700">{children}</em>,
              }}
            >
              {cleanHtmlContent(remainingText)}
            </ReactMarkdown>
          </div>
        );
      }
    }

    return parts;
  };

  const parsedContent = parseContent(content);

  return (
    <div className="content-parser">
      {parsedContent}
    </div>
  );
}