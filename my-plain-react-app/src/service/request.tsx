const apiUrl = process.env.REACT_APP_API_URL;

function missingToken(res:any) {
  if (res.status === 401) {
    localStorage.removeItem("login");
    window.location.href = "/login";
  }
}
async function Get(path: string, id?: number ) {
    let url;
    if(id){
      url = `${apiUrl}${path}/${id}`;
    }else{
      url = `${apiUrl}${path}`;
    }
    const response = await fetch(url, {
        method: "GET",
        credentials: "include", // ✅ send cookies (for same-site or CORS)
    });
    const data = await response.json();
    if(response.ok){
      return { ...data, status: response.status, ok: response.ok };
    }else{
      // TODO: Use this error to show message
      throw { ...data, status: response.status, ok: response.ok };
    }
}
async function Post(path: string, payload:any) {
  try {
    const response = await fetch(apiUrl+path, {
      method: "POST",
      credentials: "include",
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
      if(response.ok){
        return { ...data, status: response.status, ok: response.ok };
      }else{
        // TODO: Use this error to show message
        throw { ...data, status: response.status, ok: response.ok };
      }
  } catch (error) {
    throw error;
}
}
async function Edit(path: string, payload) {
   let response= await fetch(apiUrl+path, {
    method: "PUT",
    credentials: "include",
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if(response.ok){
    return { ...data, status: response.status, ok: response.ok };
  }else{
    throw { ...data, status: response.status, ok: response.ok };
  }
}
async function Delete(path: string) {
  let response = await fetch(apiUrl+path, {
    method: "DELETE",
    credentials: "include",
  });
  const data = await response.json();
  if(response.ok){
    return { ...data, status: response.status, ok: response.ok };
  }else{
    // TODO: Use this error to show message
    throw { ...data, status: response.status, ok: response.ok };
  }
  // return await response.text();
}
export {
    Get,
    Post,
    Edit,
    Delete
};