import { useState, useRef, useEffect } from 'react';
import { Bot, Send, Sparkles, MessageCircle, Heart, Pill, Calendar, FileText, Mic, Image as ImageIcon, Paperclip, ThumbsUp, ThumbsDown, Copy, Volume2 } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: 'مرحباً بك! أنا مساعدك الصحي الذكي 👋\n\nيمكنني مساعدتك في:\n• الإجابة على الأسئلة الطبية\n• تقديم نصائح صحية\n• تذكيرك بمواعيدك وأدويتك\n• تحليل أعراضك\n• إرشادك للطبيب المناسب\n\nكيف يمكنني مساعدتك اليوم؟',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickSuggestions = [
    { icon: Heart, text: 'ما هي أعراض ارتفاع ضغط الدم؟', color: 'from-red-500 to-pink-500' },
    { icon: Pill, text: 'متى يجب أن آخذ دوائي؟', color: 'from-purple-500 to-indigo-500' },
    { icon: Calendar, text: 'ما هو موعدي القادم؟', color: 'from-blue-500 to-cyan-500' },
    { icon: FileText, text: 'اشرح لي نتائج التحليل', color: 'from-green-500 to-emerald-500' },
  ];

  const conversationHistory = [
    { id: '1', title: 'استشارة حول الصداع المستمر', date: 'اليوم', preview: 'أعاني من صداع مستمر منذ...' },
    { id: '2', title: 'سؤال عن جرعة الدواء', date: 'أمس', preview: 'هل يمكنني زيادة جرعة...' },
    { id: '3', title: 'نصائح للنوم الصحي', date: '٣ مايو', preview: 'أواجه صعوبة في النوم...' },
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: 'شكراً على سؤالك. بناءً على المعلومات المتوفرة في ملفك الطبي، أنصحك بـ...\n\nيُرجى العلم أن هذه المعلومات للإرشاد العام فقط ولا تغني عن استشارة الطبيب المختص.\n\nهل تريد حجز موعد مع طبيب؟',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1000);
  };

  const handleQuickSuggestion = (text: string) => {
    setInputMessage(text);
  };

  return (
    <div className="space-y-6">
      {/* Main Chat Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Conversation History */}
        <div className="hidden lg:block lg:col-span-1 bg-card rounded-xl shadow-lg p-4 h-[600px] overflow-y-auto">
          <div className="flex items-center gap-2 mb-4 pb-4 border-b">
            <MessageCircle className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-foreground dark:text-foreground">المحادثات السابقة</h3>
          </div>
          <button className="w-full bg-primary text-white py-2.5 px-4 rounded-lg hover:shadow-lg transition-all mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            محادثة جديدة
          </button>
          <div className="space-y-2">
            {conversationHistory.map((conv) => (
              <button
                key={conv.id}
                className="w-full text-right p-3 rounded-lg hover:bg-muted dark:bg-gray-700/50 transition-colors border border-border"
              >
                <h4 className="font-semibold text-sm text-foreground dark:text-foreground mb-1 truncate">{conv.title}</h4>
                <p className="text-xs text-muted-foreground mb-1">{conv.date}</p>
                <p className="text-xs text-muted-foreground truncate">{conv.preview}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="lg:col-span-3 bg-card rounded-xl shadow-lg overflow-hidden flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="bg-primary text-white p-4 sm:p-6 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-card/20 backdrop-blur-sm p-2.5 sm:p-3 rounded-xl">
                <Bot className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold flex items-center gap-2">
                  المساعد الصحي الذكي
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </h2>
                <p className="text-xs sm:text-sm opacity-90">متصل الآن - جاهز للمساعدة</p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gradient-to-br from-gray-50 to-blue-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] ${
                    message.type === 'user'
                      ? 'bg-primary text-white rounded-2xl rounded-br-sm'
                      : 'bg-card text-foreground rounded-2xl rounded-bl-sm shadow-md'
                  } p-3 sm:p-4`}
                >
                  {message.type === 'ai' && (
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-primary p-1.5 rounded-lg">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-semibold text-sm">المساعد الذكي</span>
                    </div>
                  )}
                  <p className="text-sm sm:text-base whitespace-pre-line leading-relaxed">{message.content}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs ${message.type === 'user' ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {message.timestamp.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    {message.type === 'ai' && (
                      <div className="flex items-center gap-1 mr-auto">
                        <button className="p-1 hover:bg-muted dark:bg-gray-700 rounded transition-colors">
                          <ThumbsUp className="w-3.5 h-3.5 text-muted-foreground hover:text-green-500" />
                        </button>
                        <button className="p-1 hover:bg-muted dark:bg-gray-700 rounded transition-colors">
                          <ThumbsDown className="w-3.5 h-3.5 text-muted-foreground hover:text-red-500" />
                        </button>
                        <button className="p-1 hover:bg-muted dark:bg-gray-700 rounded transition-colors">
                          <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-primary" />
                        </button>
                        <button className="p-1 hover:bg-muted dark:bg-gray-700 rounded transition-colors">
                          <Volume2 className="w-3.5 h-3.5 text-muted-foreground hover:text-purple-500" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Suggestions */}
            {messages.length === 1 && (
              <div className="space-y-3 pt-4">
                <p className="text-center text-sm text-muted-foreground font-semibold">اقتراحات سريعة:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                  {quickSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickSuggestion(suggestion.text)}
                      className={`bg-gradient-to-r ${suggestion.color} text-white p-3 sm:p-4 rounded-xl hover:shadow-lg transition-all text-right flex items-start gap-2 sm:gap-3`}
                    >
                      <suggestion.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium">{suggestion.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 sm:p-4 bg-card border-t border-border dark:border-gray-600 flex-shrink-0">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-muted dark:bg-gray-700 rounded-lg transition-colors hidden sm:block">
                <Mic className="w-5 h-5 text-muted-foreground" />
              </button>
              <button className="p-2 hover:bg-muted dark:bg-gray-700 rounded-lg transition-colors hidden sm:block">
                <ImageIcon className="w-5 h-5 text-muted-foreground" />
              </button>
              <button className="p-2 hover:bg-muted dark:bg-gray-700 rounded-lg transition-colors hidden sm:block">
                <Paperclip className="w-5 h-5 text-muted-foreground" />
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="اكتب سؤالك أو استفسارك هنا..."
                  className="w-full px-4 py-2.5 sm:py-3 rounded-lg border-2 border-border dark:border-gray-600 focus:border-blue-500 focus:outline-none text-sm sm:text-base"
                />
              </div>
              <button
                onClick={handleSendMessage}
                className="bg-primary text-white p-2.5 sm:p-3 rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!inputMessage.trim()}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              المساعد الذكي يقدم معلومات عامة ولا يغني عن استشارة الطبيب المختص
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-6 rounded-xl text-center hover:shadow-xl transition-all">
          <MessageCircle className="w-10 h-10 mx-auto mb-3" />
          <h4 className="font-bold text-base mb-2">محادثة ذكية</h4>
          <p className="text-sm opacity-90">إجابات فورية دقيقة</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 rounded-xl text-center hover:shadow-xl transition-all">
          <Heart className="w-10 h-10 mx-auto mb-3" />
          <h4 className="font-bold text-base mb-2">نصائح صحية</h4>
          <p className="text-sm opacity-90">إرشادات مخصصة لك</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white p-6 rounded-xl text-center hover:shadow-xl transition-all">
          <FileText className="w-10 h-10 mx-auto mb-3" />
          <h4 className="font-bold text-base mb-2">تحليل طبي</h4>
          <p className="text-sm opacity-90">فهم نتائجك بسهولة</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white p-6 rounded-xl text-center hover:shadow-xl transition-all">
          <Calendar className="w-10 h-10 mx-auto mb-3" />
          <h4 className="font-bold text-base mb-2">تذكيرات ذكية</h4>
          <p className="text-sm opacity-90">لا تفوت أي موعد</p>
        </div>
      </div>
    </div>
  );
}
