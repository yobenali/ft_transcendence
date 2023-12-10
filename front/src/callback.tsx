import React, { useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
const Callback = () => {
  const location = useLocation();
  useEffect(() => {
    const test = async () => {
      try{
        // const params = new URLSearchParams(location.search);
        // console.log(params);
        // const code = params.get('code');
        // const link = 'http://localhost:3003/auth/42/callback';
        // const response = await axios.get(link, {withCredentials: true, params:{
        //   'code': code
        // }});
        // if (response.status)
        //   console.log(response.status)
      // }catch(err){
      
          // const res = await axios.get("http://localhost:3003/auth/42/callback", {withCredentials: true })
          // //   ;
          // if (res.status)
          //     window.location.href = 'http://localhost:3000/game';
      // }
    }catch(err){

    }
  }
      test()
  }, []);

  return <div>Callback Page</div>;
};

export default Callback;