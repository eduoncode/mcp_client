import { Controller, HttpCode, Post, Body, Get } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { AgentService } from 'src/domain/services/agent.service';
import { McpClient } from 'src/infrastructure/mcp/mcp.client';

interface PromptBody {
  prompt: string;
}

interface TestTaskBody {
  title: string;
  description: string;
}

@Controller('v1/prompts')
export class AppController {
  constructor(
    private readonly agentService: AgentService,
    private readonly mcpClient: McpClient,
    private readonly logger: PinoLogger,
  ) {
    this.logger.setContext(AppController.name);
  }

  @Post()
  @HttpCode(200)
  postPrompt(@Body() body: PromptBody): Promise<object> {
    const { prompt } = body;

    this.logger.info(`[AppController] Prompt requested: %s`, prompt);

    return this.agentService.invoke(prompt);
  }

  @Get('test-tools')
  @HttpCode(200)
  async getTools(): Promise<object> {
    this.logger.info(`[AppController] Listing MCP tools`);
    
    try {
      const tools = await this.mcpClient.getTools();
      return { tools };
    } catch (error: unknown) {
      this.logger.error(`[AppController] Erro ao listar tools: %o`, error);
      return {
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  @Post('test-task')
  @HttpCode(200)
  async createTestTask(@Body() body: TestTaskBody): Promise<object> {
    const { title, description } = body;

    this.logger.info(`[AppController] Creating test task: %s`, title);
    
    try {
      const result = await this.mcpClient.callTool('create_task', {
        title,
        description,
      });
      return { result };
    } catch (error: unknown) {
      this.logger.error(`[AppController] Erro ao criar tarefa: %o`, error);
      return {
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}
