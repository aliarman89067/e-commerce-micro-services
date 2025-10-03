"use client";
import React, { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";

const TestPage = () => {
  const { getToken } = useAuth();
  useEffect(() => {
    const testData = async () => {
      const token = await getToken();

      const orderRes = await fetch("http://localhost:8001/test", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // const productRes = await fetch("http://localhost:8000/test", {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //   },
      // });
      // const paymentRes = await fetch("http://localhost:8002/test", {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //   },
      // });
      // const productData = await productRes.json();
      const orderData = await orderRes.json();
      // const paymentData = await paymentRes.json();

      // console.log(productData);
      console.log(orderData);
      // console.log(paymentData);
    };
    testData();
  }, []);

  return <div>TestPage</div>;
};

export default TestPage;
