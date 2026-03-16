export class ProjectRepository {
  constructor(prisma) { this.prisma = prisma; }
  create(data) { return this.prisma.project.create({ data }); }
  findById(id) { return this.prisma.project.findUnique({ where: { id } }); }
  listByMember(userId, skip, take) {
    return this.prisma.project.findMany({
      where: { deletedAt: null, members: { some: { userId } } },
      orderBy: { createdAt: 'desc' }, skip, take
    });
  }
  countByMember(userId) {
    return this.prisma.project.count({ where: { deletedAt: null, members: { some: { userId } } } });
  }
}
