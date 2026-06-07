import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { scryptSync, randomBytes } from 'node:crypto';
import { PrismaClient } from '../src/lib/server/db/generated/client.ts';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const db = new PrismaClient({ adapter });

function hashPassword(password: string): string {
	const salt = randomBytes(16);
	const derived = scryptSync(password.normalize('NFKC'), salt, 64);
	return `${salt.toString('hex')}:${derived.toString('hex')}`;
}

async function main() {
	const email = 'demo@c4panel.dev';
	const password = 'Password1';

	const user = await db.user.upsert({
		where: { email },
		update: {},
		create: {
			email,
			name: 'Demo User',
			passwordHash: hashPassword(password),
			emailVerified: new Date()
		}
	});

	const workspace = await db.workspace.upsert({
		where: { slug: 'demo' },
		update: {},
		create: { name: 'Demo Workspace', slug: 'demo' }
	});

	await db.workspaceMember.upsert({
		where: { workspaceId_userId: { workspaceId: workspace.id, userId: user.id } },
		update: { role: 'OWNER' },
		create: { workspaceId: workspace.id, userId: user.id, role: 'OWNER' }
	});

	// Sample project with a small C4 model so the editor has something to show.
	const existingProject = await db.project.findFirst({
		where: { workspaceId: workspace.id, name: 'Internet Banking' }
	});

	if (!existingProject) {
		const project = await db.project.create({
			data: {
				workspaceId: workspace.id,
				name: 'Internet Banking',
				description: 'Classic C4 example: an internet banking system.'
			}
		});

		const customer = await db.modelObject.create({
			data: {
				projectId: project.id,
				type: 'ACTOR',
				name: 'Personal Banking Customer',
				displayDescription: 'A customer of the bank.',
				isExternal: true
			}
		});

		const banking = await db.modelObject.create({
			data: {
				projectId: project.id,
				type: 'SYSTEM',
				name: 'Internet Banking System',
				displayDescription: 'Allows customers to view and manage accounts.'
			}
		});

		const mainframe = await db.modelObject.create({
			data: {
				projectId: project.id,
				type: 'SYSTEM',
				name: 'Mainframe Banking System',
				displayDescription: 'Stores core banking information.',
				isExternal: true
			}
		});

		const c1 = await db.connection.create({
			data: {
				projectId: project.id,
				sourceId: customer.id,
				targetId: banking.id,
				label: 'Views accounts, makes payments',
				technology: 'HTTPS'
			}
		});

		const c2 = await db.connection.create({
			data: {
				projectId: project.id,
				sourceId: banking.id,
				targetId: mainframe.id,
				label: 'Gets account information from',
				technology: 'XML/HTTPS'
			}
		});

		const diagram = await db.diagram.create({
			data: {
				projectId: project.id,
				name: 'System Context',
				level: 'CONTEXT'
			}
		});

		await db.diagramNode.createMany({
			data: [
				{ diagramId: diagram.id, objectId: customer.id, x: 360, y: 40 },
				{ diagramId: diagram.id, objectId: banking.id, x: 320, y: 280 },
				{ diagramId: diagram.id, objectId: mainframe.id, x: 320, y: 520 }
			]
		});

		await db.diagramEdge.createMany({
			data: [
				{ diagramId: diagram.id, connectionId: c1.id },
				{ diagramId: diagram.id, connectionId: c2.id }
			]
		});

		// A couple of seed tag groups + technologies.
		const statusGroup = await db.tagGroup.create({
			data: { projectId: project.id, name: 'Status', exclusive: true, allowMultiple: false }
		});
		await db.tag.createMany({
			data: [
				{ groupId: statusGroup.id, name: 'Live', color: '#16a34a' },
				{ groupId: statusGroup.id, name: 'Future', color: '#2563eb' }
			]
		});
	}

	console.log(`Seeded. Login: ${email} / ${password}`);
}

main()
	.then(() => db.$disconnect())
	.catch(async (e) => {
		console.error(e);
		await db.$disconnect();
		process.exit(1);
	});
