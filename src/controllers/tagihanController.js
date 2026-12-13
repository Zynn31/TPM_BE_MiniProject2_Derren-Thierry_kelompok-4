import { prisma } from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';
import { HttpError } from '../middlewares/errorHandler.js';

const include = { category: true };

const toDto = ({ category, ...t }) => ({ ...t, kategori: category.nama });

const buildData = ({ kategori, ...rest }) => ({
  ...rest,
  category: {
    connectOrCreate: { where: { nama: kategori }, create: { nama: kategori } },
  },
});

export const getAll = async (req, res, next) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const data = await prisma.tagihan.findMany({
      where: search ? { nama: { contains: search } } : undefined,
      orderBy: { id: 'asc' },
      include,
    });
    sendSuccess(res, data.map(toDto), 'Daftar tagihan.');
  } catch (err) {
    next(err);
  }
};

export const getById = async (req, res, next) => {
  try {
    const data = await prisma.tagihan.findUnique({ where: { id: req.id }, include });
    if (!data) throw new HttpError(404, 'Tagihan tidak ditemukan.');
    sendSuccess(res, toDto(data));
  } catch (err) {
    next(err);
  }
};

export const create = async (req, res, next) => {
  try {
    const data = await prisma.tagihan.create({ data: buildData(req.data), include });
    sendSuccess(res, toDto(data), 'Tagihan ditambahkan.', 201);
  } catch (err) {
    next(err);
  }
};

export const update = async (req, res, next) => {
  try {
    const data = await prisma.tagihan.update({
      where: { id: req.id },
      data: buildData(req.data),
      include,
    });
    sendSuccess(res, toDto(data), 'Tagihan diperbarui.');
  } catch (err) {
    next(err);
  }
};

export const setLunas = async (req, res, next) => {
  try {
    const data = await prisma.tagihan.update({
      where: { id: req.id },
      data: { lunas: req.data.lunas },
      include,
    });
    sendSuccess(res, toDto(data), 'Status lunas diperbarui.');
  } catch (err) {
    next(err);
  }
};

export const remove = async (req, res, next) => {
  try {
    await prisma.tagihan.delete({ where: { id: req.id } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};