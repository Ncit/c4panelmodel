import { db } from '../db';

export async function listTagGroups(projectId: string) {
	return db.tagGroup.findMany({
		where: { projectId },
		include: {
			tags: {
				include: {
					objects: { select: { objectId: true } },
					_count: { select: { objects: true } }
				},
				orderBy: { order: 'asc' }
			}
		},
		orderBy: { order: 'asc' }
	});
}

export async function createTagGroup(projectId: string, name: string) {
	const count = await db.tagGroup.count({ where: { projectId } });
	return db.tagGroup.create({
		data: { projectId, name, order: count }
	});
}

export async function deleteTagGroup(groupId: string) {
	return db.tagGroup.delete({ where: { id: groupId } });
}

export async function createTag(groupId: string, name: string, color = '#6366f1') {
	const count = await db.tag.count({ where: { groupId } });
	return db.tag.create({
		data: { groupId, name, color, order: count }
	});
}

export async function updateTag(tagId: string, data: { name?: string; color?: string }) {
	return db.tag.update({ where: { id: tagId }, data });
}

export async function deleteTag(tagId: string) {
	return db.tag.delete({ where: { id: tagId } });
}

export async function assignTag(objectId: string, tagId: string) {
	return db.objectTag.upsert({
		where: { objectId_tagId: { objectId, tagId } },
		create: { objectId, tagId },
		update: {}
	});
}

export async function unassignTag(objectId: string, tagId: string) {
	return db.objectTag.deleteMany({ where: { objectId, tagId } });
}
