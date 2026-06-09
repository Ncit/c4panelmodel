import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// GET /api/v1/openapi — OpenAPI 3.0 spec for the REST API.
export const GET: RequestHandler = async () => {
	const spec = {
		openapi: '3.0.3',
		info: {
			title: 'C4 Panel Model API',
			description: 'REST API for managing architecture models, diagrams, flows, tags, and decision records.',
			version: '1.0.0'
		},
		servers: [{ url: '/api/v1', description: 'Production' }],
		security: [{ bearerAuth: [] }],
		paths: {
			'/landscapes': {
				get: {
					summary: 'List projects',
					parameters: [
						{ name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
						{ name: 'offset', in: 'query', schema: { type: 'integer', default: 0 } }
					],
					responses: { '200': { description: 'List of projects' } }
				}
			},
			'/landscapes/{id}': {
				get: {
					summary: 'Get project details',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					responses: { '200': { description: 'Project details with counts' } }
				}
			},
			'/landscapes/{id}/model/objects': {
				get: {
					summary: 'List model objects',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'limit', in: 'query', schema: { type: 'integer', default: 100 } },
						{ name: 'offset', in: 'query', schema: { type: 'integer', default: 0 } }
					],
					responses: { '200': { description: 'List of model objects' } }
				},
				post: {
					summary: 'Create model object',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									required: ['type', 'name'],
									properties: {
										type: { type: 'string', enum: ['ACTOR', 'SYSTEM', 'CONTAINER', 'COMPONENT', 'GROUP', 'STORE'] },
										name: { type: 'string' },
										description: { type: 'string' },
										status: { type: 'string', enum: ['LIVE', 'FUTURE', 'DEPRECATED', 'REMOVED'] },
										isExternal: { type: 'boolean' },
										parentId: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '201': { description: 'Object created' } }
				}
			},
			'/landscapes/{id}/model/objects/{objectId}': {
				get: {
					summary: 'Get model object with tags and technologies',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'objectId', in: 'path', required: true, schema: { type: 'string' } }
					],
					responses: { '200': { description: 'Model object details' } }
				},
				patch: {
					summary: 'Update model object',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'objectId', in: 'path', required: true, schema: { type: 'string' } }
					],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										type: { type: 'string' },
										description: { type: 'string' },
										status: { type: 'string' },
										isExternal: { type: 'boolean' },
										parentId: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '200': { description: 'Object updated' } }
				},
				delete: {
					summary: 'Delete model object',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'objectId', in: 'path', required: true, schema: { type: 'string' } }
					],
					responses: { '200': { description: 'Object deleted' } }
				}
			},
			'/landscapes/{id}/model/connections': {
				get: {
					summary: 'List connections',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					responses: { '200': { description: 'List of connections' } }
				},
				post: {
					summary: 'Create connection',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									required: ['sourceId', 'targetId'],
									properties: {
										sourceId: { type: 'string' },
										targetId: { type: 'string' },
										label: { type: 'string' },
										technology: { type: 'string' },
										direction: { type: 'string', enum: ['OUTGOING', 'BIDIRECTIONAL', 'NONE'] },
										lineStyle: { type: 'string', enum: ['SOLID', 'DASHED', 'DOTTED'] }
									}
								}
							}
						}
					},
					responses: { '201': { description: 'Connection created' } }
				}
			},
			'/landscapes/{id}/model/connections/{connId}': {
				get: {
					summary: 'Get connection details',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'connId', in: 'path', required: true, schema: { type: 'string' } }
					],
					responses: { '200': { description: 'Connection with source/target/tags' } }
				},
				patch: {
					summary: 'Update connection',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'connId', in: 'path', required: true, schema: { type: 'string' } }
					],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									properties: {
										label: { type: 'string' },
										technology: { type: 'string' },
										direction: { type: 'string' },
										lineStyle: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '200': { description: 'Connection updated' } }
				},
				delete: {
					summary: 'Delete connection',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'connId', in: 'path', required: true, schema: { type: 'string' } }
					],
					responses: { '200': { description: 'Connection deleted' } }
				}
			},
			'/landscapes/{id}/diagrams': {
				get: {
					summary: 'List diagrams',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					responses: { '200': { description: 'List of diagrams' } }
				}
			},
			'/landscapes/{id}/diagrams/{diagramId}': {
				get: {
					summary: 'Get diagram with nodes and edges',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'diagramId', in: 'path', required: true, schema: { type: 'string' } }
					],
					responses: { '200': { description: 'Diagram with nodes and edges' } }
				},
				patch: {
					summary: 'Update diagram',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'diagramId', in: 'path', required: true, schema: { type: 'string' } }
					],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										description: { type: 'string' },
										scopeObjectId: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '200': { description: 'Diagram updated' } }
				},
				delete: {
					summary: 'Delete diagram',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'diagramId', in: 'path', required: true, schema: { type: 'string' } }
					],
					responses: { '200': { description: 'Diagram deleted' } }
				}
			},
			'/landscapes/{id}/flows': {
				get: {
					summary: 'List flows',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'limit', in: 'query', schema: { type: 'integer', default: 50 } },
						{ name: 'offset', in: 'query', schema: { type: 'integer', default: 0 } }
					],
					responses: { '200': { description: 'List of flows' } }
				},
				post: {
					summary: 'Create flow',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									required: ['name'],
									properties: {
										name: { type: 'string' },
										description: { type: 'string' },
										diagramId: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '201': { description: 'Flow created' } }
				}
			},
			'/landscapes/{id}/tags': {
				get: {
					summary: 'List tag groups with tags',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					responses: { '200': { description: 'Tag groups with nested tags' } }
				},
				post: {
					summary: 'Create tag (and group if needed)',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									required: ['name'],
									properties: {
										name: { type: 'string' },
										color: { type: 'string' },
										groupName: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '201': { description: 'Tag created' } }
				}
			},
			'/landscapes/{id}/decisions': {
				get: {
					summary: 'List decision records',
					parameters: [
						{ name: 'id', in: 'path', required: true, schema: { type: 'string' } },
						{ name: 'status', in: 'query', schema: { type: 'string' } },
						{ name: 'limit', in: 'query', schema: { type: 'integer', default: 50 } },
						{ name: 'offset', in: 'query', schema: { type: 'integer', default: 0 } }
					],
					responses: { '200': { description: 'List of decision records' } }
				},
				post: {
					summary: 'Create decision record',
					parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
					requestBody: {
						content: {
							'application/json': {
								schema: {
									type: 'object',
									required: ['title'],
									properties: {
										title: { type: 'string' },
										status: { type: 'string', enum: ['PROPOSED', 'ACCEPTED', 'DEPRECATED', 'SUPERSEDED'] },
										context: { type: 'string' },
										decision: { type: 'string' },
										consequences: { type: 'string' }
									}
								}
							}
						}
					},
					responses: { '201': { description: 'Decision created' } }
				}
			}
		},
		components: {
			securitySchemes: {
				bearerAuth: {
					type: 'http',
					scheme: 'bearer',
					description: 'API key generated from workspace settings'
				}
			},
			schemas: {
				Error: {
					type: 'object',
					properties: {
						error: { type: 'string' },
						details: { type: 'object', additionalProperties: { type: 'string' } }
					}
				}
			}
		}
	};

	return json(spec);
};
