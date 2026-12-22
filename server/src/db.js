import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import CeilingType from './models/CeilingType.js';
import { ceilingSeed } from '../../client/src/data/ceilings.js';

let memoryServer;

async function seedCeilings() {
  await CeilingType.deleteMany({});
  await CeilingType.insertMany(ceilingSeed);
  console.log(`Каталог видов потолков записан в MongoDB: ${ceilingSeed.length}`);
}

export async function connectDb() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/potolok_pro';

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    console.log(`MongoDB подключена: ${uri}`);
  } catch (error) {
    console.log('Локальная MongoDB недоступна, запускаю встроенную базу в памяти');
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri('potolok_pro'));
    console.log('Встроенная MongoDB запущена');
  }

  await seedCeilings();
}

export async function disconnectDb() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
}
