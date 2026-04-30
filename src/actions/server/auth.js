'use server';

import { dbConnect } from '@/lib/dbconnect';
import bcrypt from 'bcryptjs';

// convert file to base64
const fileToBase64 = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  return buffer.toString('base64');
};

export const postUser = async (payload) => {

  try {
    const userCollection = await dbConnect('users');

    const name = payload.get('name');
    const email = payload.get('email');
    const password = payload.get('password');
    const imageFile = payload.get('image');
    console.log(imageFile, 'auth js');
    

    if (!email || !password || !name) {
      return { success: false, message: 'Missing fields' };
    }

    const isExist = await userCollection.findOne({ email });

    if (isExist) {
      return { success: false, message: 'User already exists' };
    }

    const hashPassword = await bcrypt.hash(password, 10);

    let imageUrl = '';

    // ✅ FIXED IMAGE UPLOAD
    if (imageFile && imageFile.size > 0) {
      const base64Image = await fileToBase64(imageFile);

      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: new URLSearchParams({
            image: base64Image,
          }),
        }
      );

      const imgData = await res.json();

      if (!imgData.success) {
        console.log(imgData);
        return {
          success: false,
          message: 'Image upload failed',
        };
      }

      imageUrl = imgData.data.url;
    }

    const newUser = {
      name,
      email,
      password: hashPassword,
      image: imageUrl,
      role: 'user',
      createdAt: new Date(),
    };
console.log(newUser, 'from new user');

    await userCollection.insertOne(newUser);

    return {
      success: true,
      message: 'User registered successfully',
    };
  } catch (error) {
    console.log('SERVER ERROR:', error);
    return {
      success: false,
      message: 'Server error',
    };
  }
};
