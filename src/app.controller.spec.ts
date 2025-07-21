import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './presentation/http/app.controller';
import { AgentService } from './domain/services/agent.service';
import { PinoLogger } from 'nestjs-pino';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const mockAgentService = {
      invoke: jest.fn().mockReturnValue({ message: 'test response' }),
    };

    const mockLogger = {
      setContext: jest.fn(),
      info: jest.fn(),
    };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AgentService,
          useValue: mockAgentService,
        },
        {
          provide: PinoLogger,
          useValue: mockLogger,
        },
      ],
    }).compile();

    appController = app.get(AppController);
  });

  describe('postPrompt', () => {
    it('should return agent response', () => {
      const body = { prompt: 'test prompt' };
      const result = appController.postPrompt(body);

      expect(result).toEqual({ message: 'test response' });
    });
  });
});
