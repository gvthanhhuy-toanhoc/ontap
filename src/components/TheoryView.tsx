import { Topic } from '../data/curriculum';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface TheoryViewProps {
  topic: Topic;
}

export default function TheoryView({ topic }: TheoryViewProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="prose prose-slate prose-indigo max-w-none">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">{topic.title}</h1>
          <div className="bg-indigo-50 text-indigo-800 px-4 py-3 rounded-lg mb-8 text-sm font-medium border border-indigo-100">
            {topic.description}
          </div>
          
          <div className="markdown-body">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex]}
              components={{
                h1: ({node, ...props}) => <h1 className="text-2xl font-bold mt-8 mb-4 text-slate-800" {...props} />,
                h2: ({node, ...props}) => <h2 className="text-xl font-bold mt-6 mb-3 text-slate-800 border-b border-slate-100 pb-2" {...props} />,
                h3: ({node, ...props}) => <h3 className="text-lg font-semibold mt-5 mb-2 text-indigo-600" {...props} />,
                ul: ({node, ...props}) => <ul className="list-disc list-outside ml-5 space-y-1 my-4 text-slate-600" {...props} />,
                li: ({node, ...props}) => <li className="pl-1" {...props} />,
                p: ({node, ...props}) => <p className="leading-relaxed text-slate-600 my-3" {...props} />,
                strong: ({node, ...props}) => <strong className="font-semibold text-slate-900" {...props} />,
              }}
            >
              {topic.theory}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
