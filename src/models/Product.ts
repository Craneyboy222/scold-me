/* Product model (Note: This seems like a typo, assuming Project is intended) */

import prisma from '../lib/database';

export const getAllProjects = async () => {
  return await prisma.project.findMany();
};

export const createProject = async (data) => {
  return await prisma.project.create({ data });
};

export const getProjectById = async (id) => {
  return await prisma.project.findUnique({ where: { id } });
};

export const updateProject = async (id, data) => {
  return await prisma.project.update({ where: { id }, data });
};

export const deleteProject = async (id) => {
  return await prisma.project.delete({ where: { id } });
};
