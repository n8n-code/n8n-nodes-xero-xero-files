import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { filesDescription } from './resources/files';

export class XeroXeroFiles implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'xero-xero-files',
		name: 'N8nDevXeroXeroFiles',
		icon: { light: 'file:./xero-xero-files.svg', dark: 'file:./xero-xero-files.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'These endpoints are specific to Xero Files API',
		defaults: { name: 'xero-xero-files' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevXeroXeroFilesApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Files",
					"value": "Files",
					"description": "Operations available to regular developers"
				}
			],
			"default": ""
		},
		...filesDescription
		],
	};
}
