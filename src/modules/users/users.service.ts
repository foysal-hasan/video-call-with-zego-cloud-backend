import { prisma } from "../../lib/prisma.js";

const toSafeUser = (user: {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  createdAt: Date;
  updatedAt: Date;
}) => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatar: user.avatar ? `${process.env.app_url}${user.avatar}` : user.avatar,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const getAllUsers = async (id: string | undefined) => {
  const users = await prisma.user.findMany({
    where: {
      NOT: {
        id,
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return users.map(toSafeUser);
};
