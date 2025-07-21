import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ConfigurationType } from 'src/config/configuration';
import { McpTool, McpToolCallResult } from 'src/types/mcp.types';

@Injectable()
export class McpClient {
  private readonly mcpServer: string;
  private readonly mcpClientName: string;
  private readonly mcpClientVersion: string;

  private clientPromise: Promise<Client>;

  constructor(
    private readonly configService: ConfigService<ConfigurationType>,
  ) {
    this.mcpServer = this.configService.get<string>(
      'mcpServer',
      'http://localhost:8000/mcp',
    );
    this.mcpClientName = this.configService.get<string>(
      'mcpClientName',
      'nest-mcp-client',
    );
    this.mcpClientVersion = this.configService.get<string>(
      'mcpClientVersion',
      '1.0.0',
    );

    this.clientPromise = this.initClient();
  }

  private async initClient(): Promise<Client> {
    const client = new Client({
      name: this.mcpClientName,
      version: this.mcpClientVersion,
    });

    const transport = new StreamableHTTPClientTransport(
      new URL(this.mcpServer),
    );
    await client.connect(transport);

    return client;
  }

  public async getTools(): Promise<McpTool[]> {
    const client = await this.clientPromise;
    const { tools } = await client.listTools();
    return tools as McpTool[];
  }

  public async callTool(
    name: string,
    args: Record<string, unknown>,
  ): Promise<McpToolCallResult> {
    const client = await this.clientPromise;

    const result = await client.callTool({
      name,
      arguments: args,
    });

    return result as McpToolCallResult;
  }
}
