import { ApplicationNode } from '@universal-robots/contribution-api';

export interface MyDaemonApplicationNode extends ApplicationNode {
  type: string;
  version: string;
  text?: string;
}
