'use client';

import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';

const useAuthData = () => {
  const { data: session } = useSession();
  const [data, setData] = useState(null);

  useEffect(() => {
    const email = session?.user?.email;
    console.log(email, 'check email');
    

    if (!email) return;

    const fetchData = async () => {
      try {
        const res = await fetch(`/api/getauthdata?email=${email}`);

        if (!res.ok) throw new Error('API failed');

        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [session?.user?.email]);

  return data;
};

export default useAuthData;
