export async function getProducts(limit = 40){
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products${limit&& `?limit=${limit}`}`)
      if (!res.ok){
        throw new Error(res.statusText)
      }
      const data = await res.json();
      return data;
    } catch (err){
      console.log(err);
    }
  }