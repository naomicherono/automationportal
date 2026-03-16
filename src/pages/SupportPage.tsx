import { useState } from 'react';
import { Send, Bot, ChevronRight, Search } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqCategories = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'How do I upload an interactions file?',
        a: 'Navigate to Automations > Interactions DIY, then drag and drop your Excel file into the upload zone or click to browse. Make sure your file follows the required format.',
      },
      {
        q: 'What file formats are supported?',
        a: 'We support .xlsx and .xls Excel formats. Maximum file size is 10MB with up to 1000 rows per upload.',
      },
    ],
  },
  {
    category: 'Troubleshooting',
    questions: [
      {
        q: 'Why did my automation fail?',
        a: 'Common reasons include: invalid file format, missing required columns, data validation errors, or server timeout. Check the error message in the history table for specific details.',
      },
      {
        q: 'How do I check server logs?',
        a: 'Go to the Servers page, find your server, and click the Terminal icon to expand the logs viewer.',
      },
    ],
  },
  {
    category: 'Server Issues',
    questions: [
      {
        q: 'What do the server status colors mean?',
        a: 'Green = Online, Red = Offline, Yellow = Restarting, Blue = Maintenance.',
      },
      {
        q: 'How often are servers monitored?',
        a: 'Servers are checked every 60 seconds. You can manually refresh using the Refresh button.',
      },
    ],
  },
];

const faqChips = ['Getting Started', 'File Upload', 'Server Monitoring', 'Automations', 'Troubleshooting', 'API Access'];

const initialMessages = [
  {
    id: 1,
    sender: 'bot',
    text: 'Hello! I\'m the Siebel CRM Assistant. How can I help you today?',
    time: '14:30',
  },
];

export function SupportPage() {
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputMessage,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate bot typing
    setIsTyping(true);
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        sender: 'bot',
        text: 'I understand you need help. Let me check that for you...',
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickReply = (text: string) => {
    setInputMessage(text);
  };

  return (
    <div className="space-y-6">
      {/* FAQ Chips */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Frequently Asked Questions</h3>
            <Button
              variant="link"
              className="text-sm gap-1"
              onClick={() => setIsFaqModalOpen(true)}
            >
              View All FAQs
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {faqChips.map((chip) => (
              <Button
                key={chip}
                variant="outline"
                size="sm"
                className="whitespace-nowrap"
                onClick={() => setIsFaqModalOpen(true)}
              >
                {chip}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Interface */}
      <Card className="h-[600px] flex flex-col">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
              <Bot className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <div className="text-base">Siebel CRM Assistant</div>
              <div className="text-xs font-normal text-muted-foreground">Online</div>
            </div>
          </CardTitle>
        </CardHeader>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.sender === 'user'
                      ? 'text-primary-foreground/70'
                      : 'text-muted-foreground'
                  }`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg p-3">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Quick Replies */}
        <div className="border-t p-3">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickReply('Check server status')}
            >
              Check server status
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickReply('How do I upload a file?')}
            >
              How do I upload a file?
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickReply('View automation history')}
            >
              View automation history
            </Button>
          </div>
        </div>

        {/* Input */}
        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button onClick={handleSendMessage}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* FAQ Modal */}
      <Dialog open={isFaqModalOpen} onOpenChange={setIsFaqModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Frequently Asked Questions</DialogTitle>
          </DialogHeader>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search FAQs..." className="pl-9" />
            </div>
          </div>
          <ScrollArea className="h-[500px]">
            <Accordion type="single" collapsible className="w-full">
              {faqCategories.map((category, catIndex) => (
                <div key={catIndex} className="mb-6">
                  <h3 className="text-sm font-semibold mb-2">{category.category}</h3>
                  {category.questions.map((faq, qIndex) => (
                    <AccordionItem key={qIndex} value={`${catIndex}-${qIndex}`}>
                      <AccordionTrigger className="text-sm">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </div>
              ))}
            </Accordion>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
