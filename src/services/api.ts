import { ModelConfig } from '../types';

export class APIService {
  static async sendMessage(
    message: string, 
    model: ModelConfig, 
    apiKey?: string,
    history: Array<{role: string, content: string}> = []
  ): Promise<string> {
    try {
      if (model.provider === 'Hugging Face') {
        return await this.sendToHuggingFace(message, model, apiKey);
      } else if (model.provider === 'Groq') {
        return await this.sendToGroq(message, model, history, apiKey);
      } else if (model.provider === 'Together AI') {
        return await this.sendToTogetherAI(message, model, history, apiKey);
      } else {
        // DeepSeek 和其他 OpenAI 兼容的服务
        return await this.sendToOpenAICompatible(message, model, history, apiKey);
      }
    } catch (error) {
      console.error('API Error:', error);
      throw new Error('抱歉，模型响应失败。请检查网络连接或模型配置。');
    }
  }

  private static async sendToGroq(
    message: string,
    model: ModelConfig,
    history: Array<{role: string, content: string}>,
    apiKey?: string
  ): Promise<string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const messages = [
      ...history,
      { role: 'user', content: message }
    ];

    const response = await fetch(model.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768', // Groq 的 Mixtral 模型
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Groq API 密钥无效。请在设置中配置正确的 Groq API Key。');
      } else if (response.status === 429) {
        throw new Error('Groq API 调用频率超限。请稍后再试。');
      }
      
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.error?.message || `Groq API 错误: ${response.status}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '抱歉，我无法生成回复。';
  }

  private static async sendToTogetherAI(
    message: string,
    model: ModelConfig,
    history: Array<{role: string, content: string}>,
    apiKey?: string
  ): Promise<string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const messages = [
      ...history,
      { role: 'user', content: message }
    ];

    const response = await fetch(model.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: 'meta-llama/Llama-2-70b-chat-hf', // Together AI 的 Llama 2 70B 模型
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Together AI API 密钥无效。请在设置中配置正确的 Together AI API Key。');
      } else if (response.status === 429) {
        throw new Error('Together AI API 调用频率超限。请稍后再试。');
      }
      
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.error?.message || `Together AI API 错误: ${response.status}`;
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '抱歉，我无法生成回复。';
  }

  private static async sendToHuggingFace(
    message: string, 
    model: ModelConfig, 
    apiKey?: string
  ): Promise<string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const response = await fetch(model.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        inputs: message,
        parameters: {
          max_new_tokens: 512,
          temperature: 0.7,
          do_sample: true,
          return_full_text: false
        },
        options: {
          wait_for_model: true
        }
      }),
    });

    if (!response.ok) {
      if (response.status === 503) {
        throw new Error('Hugging Face 模型正在加载中，请稍后再试。');
      } else if (response.status === 429) {
        throw new Error('Hugging Face API 调用频率超限，请稍后再试。');
      }
      throw new Error(`Hugging Face API error: ${response.status}`);
    }

    const data = await response.json();
    
    // 处理不同的响应格式
    if (Array.isArray(data) && data.length > 0) {
      const result = data[0];
      if (typeof result === 'string') {
        return result;
      } else if (result.generated_text) {
        return result.generated_text.replace(message, '').trim();
      }
    }
    
    return '抱歉，我无法生成回复。';
  }

  private static async sendToOpenAICompatible(
    message: string, 
    model: ModelConfig, 
    history: Array<{role: string, content: string}>,
    apiKey?: string
  ): Promise<string> {
    // 检查是否需要 API 密钥
    if ((model.apiUrl.includes('api.openai.com') || model.provider === 'DeepSeek') && !apiKey) {
      const providerName = model.provider === 'DeepSeek' ? 'DeepSeek' : 'OpenAI';
      throw new Error(`${providerName} API 需要有效的 API 密钥。请在设置中配置你的 ${providerName} API Key。`);
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (apiKey) {
      headers['Authorization'] = `Bearer ${apiKey}`;
    }

    const messages = [
      ...history,
      { role: 'user', content: message }
    ];

    // 根据不同的提供商设置不同的模型名称
    let modelName = 'gpt-3.5-turbo';
    if (model.provider === 'DeepSeek') {
      modelName = 'deepseek-chat';
    }

    const response = await fetch(model.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: modelName,
        messages: messages,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('API 密钥无效或已过期。请检查你的 API 密钥是否正确。');
      } else if (response.status === 402) {
        const providerName = model.provider || 'API';
        throw new Error(`${providerName} 账户余额不足。请充值或切换到其他免费模型（如 Hugging Face）。`);
      } else if (response.status === 429) {
        throw new Error('API 调用频率超限。请稍后再试。');
      } else if (response.status === 403) {
        throw new Error('API 访问被拒绝。请检查你的账户权限。');
      }
      
      const errorData = await response.json().catch(() => null);
      const errorMessage = errorData?.error?.message || `API 错误: ${response.status}`;
      
      // 特殊处理余额不足错误
      if (errorMessage.includes('Insufficient Balance') || errorMessage.includes('balance')) {
        throw new Error(`${model.provider} 账户余额不足。建议切换到 Hugging Face 等免费模型。`);
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '抱歉，我无法生成回复。';
  }

  private static buildPrompt(message: string, history: Array<{role: string, content: string}>): string {
    let prompt = '';
    
    for (const msg of history) {
      if (msg.role === 'user') {
        prompt += `用户: ${msg.content}\n`;
      } else if (msg.role === 'assistant') {
        prompt += `助手: ${msg.content}\n`;
      }
    }
    
    prompt += `用户: ${message}\n助手: `;
    return prompt;
  }

  static async testModelConnection(model: ModelConfig, apiKey?: string): Promise<boolean> {
    try {
      await this.sendMessage('你好', model, apiKey, []);
      return true;
    } catch {
      return false;
    }
  }
}