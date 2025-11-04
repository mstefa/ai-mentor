import { OpenAIConfig } from '../../shared/config/OpenAIConfig';
import { generateUuid } from '../../shared/utils/uuidGenerator';
import { LearningGoal } from '../domain/LearningGoal';
import { LearningPlan } from '../domain/LearningPlan';
import { LearningPlanGenerator } from '../domain/LearningPlanGenerator';
import { Resource } from '../domain/value-objects/Resource';
import { Topic } from '../domain/value-objects/Topic';
import { WeeklyTopic } from '../domain/value-objects/WeeklyTopic';

export interface GeneratedWeeklyPlan {
  weekNumber: number;
  topic: string;
  resources: Array<{
    url: string;
    description: string;
  }>;
}

export class OpenAILearningPlanGenerator implements LearningPlanGenerator {
  constructor(private readonly config: OpenAIConfig) { }

  async generatePlan(goal: LearningGoal): Promise<LearningPlan> {
    const prompt = this.buildPrompt(goal);
    const completion = await this.callOpenAI(prompt);
    const weeklyPlans = this.parseResponse(completion);

    return this.createLearningPlan(weeklyPlans);
  }

  private buildPrompt(goal: LearningGoal): string {
    return `Create a ${goal.durationWeeks.value}-week learning plan for the topic: "${goal.topic.value}".
    For each week, provide:
    1. A specific subtopic to focus on
    2. 2-3 online resources (articles, videos, or tutorials) with URLs
    
    Return the response in this exact JSON format:
    {
      "weeks": [
        {
          "weekNumber": 1,
          "topic": "Specific subtopic name",
          "resources": [
            {
              "url": "https://example.com/resource",
              "description": "Brief description of the resource"
            }
          ]
        }
      ]
    }`;
  }

  private async callOpenAI(prompt: string): Promise<string> {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.config.apiKey}`
      },
      body: JSON.stringify({
        model: this.config.model,
        messages: [
          {
            role: 'system',
            content: 'You are an expert curriculum designer. Create detailed, practical learning plans with high-quality resource recommendations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: this.config.temperature,
        max_tokens: this.config.maxTokens
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.statusText}`);
    }

    const data = await response.json();

    return data.choices[0].message.content;
  }

  private parseResponse(completion: string): GeneratedWeeklyPlan[] {
    try {
      const parsed = JSON.parse(completion);

      return parsed.weeks;
    } catch (error) {
      throw new Error('Failed to parse OpenAI response as JSON');
    }
  }

  private createLearningPlan(weeklyPlans: GeneratedWeeklyPlan[]): LearningPlan {
    const weeklyTopics = weeklyPlans.map(week => {
      const resources = week.resources.map(r =>
        new Resource(r.url, r.description)
      );

      return new WeeklyTopic(
        week.weekNumber,
        new Topic(week.topic),
        resources
      );
    });

    return new LearningPlan(generateUuid(), weeklyTopics);
  }
}
