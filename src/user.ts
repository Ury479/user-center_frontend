import myAxios from "@/request";

/**
 * 后端返回的用户信息结构
 */
export interface CurrentUser {
  id: number;
  userAccount: string;
  username: string;
  avatarUrl: string;
  userRole: number;
  createTime: string;
}

/**
 * Login request payload
 */
export interface UserLoginRequest {
  userAccount: string;
  userPassword: string;
}

/**
 * Register request payload
 */
export interface UserRegisterRequest {
  userAccount: string;
  userPassword: string;
  checkPassword: string;
  planetCode: string;
}

/**
 * 用户注册
 * 后端返回 BaseResponse<Long>，axios 已解包成 Long → number
 */
export async function userRegister(data: UserRegisterRequest): Promise<number> {
  const userId = (await myAxios.post("/user/register", data)) as number;
  return userId;
}

/**
 * 用户登录
 * 后端 BaseResponse<User>
 * axios 返回 CurrentUser
 */
export async function userLogin(data: UserLoginRequest): Promise<CurrentUser> {
  const user = (await myAxios.post("/user/login", data)) as CurrentUser;
  return user;
}

/**
 * 用户注销
 * 后端 BaseResponse<Integer>
 * axios 返回 number
 */
export async function userLogout(): Promise<number> {
  const result = (await myAxios.post("/user/logout")) as number;
  return result;
}

/**
 * 获取当前用户
 */
export const getCurrentUser = async () => {
  return myAxios.request({
    url: "/user/current", // removed /api
    method: "GET",
  });
};

/**
 * 管理员搜索用户
 */
export async function searchUsers(username: string): Promise<CurrentUser[]> {
  const list = (await myAxios.get("/user/search", {
    params: { username },
  })) as CurrentUser[];
  return list;
}

/**
 * 管理员删除用户
 */
export async function deleteUser(id: number): Promise<boolean> {
  const ok = (await myAxios.post("/user/delete", null, {
    params: { id },
  })) as boolean;
  return ok;
}
