// Types for MCP (Model Context Protocol) tools and responses
import { ChatCompletion } from 'openai/resources/index';

export interface McpTool {
  name: string;
  description: string;
  inputSchema: {
    type: string;
    properties?: Record<string, any>;
    required?: string[];
    [key: string]: any;
  };
}

export interface McpToolCallResult {
  content?: Array<{
    type: string;
    text?: string;
    [key: string]: any;
  }>;
  isError?: boolean;
  [key: string]: any;
}

export interface ToolCall {
  id: string;
  type: 'function';
  function: {
    name: string;
    arguments: string;
  };
}

export interface GetBestToolResult {
  toolName: string | null;
  args: Record<string, unknown>;
  toolCall: ToolCall | null;
  initial: ChatCompletion;
}
