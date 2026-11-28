import { config } from '../config.ts';
import {
  ActivityApi,
  AuthApi,
  CategoryApi,
  Configuration,
  ProjectAssociateApi,
  ProjectUserApi,
  SchoolYearApi,
  StatisticsApi,
  StudentOnActivityApi,
  StudentOnSchoolYearApi,
  UserRequestsApi,
  UsersApi,
} from './codegen';
import { http } from './http.ts';

const configuration = new Configuration();
const basePath = config.apiUrl;

/** The generated API classes, all bound to the shared HTTP instance. Feature `api/` modules call these. */
export const client = {
  activity: new ActivityApi(configuration, basePath, http),
  auth: new AuthApi(configuration, basePath, http),
  category: new CategoryApi(configuration, basePath, http),
  projectAssociate: new ProjectAssociateApi(configuration, basePath, http),
  projectUser: new ProjectUserApi(configuration, basePath, http),
  schoolYear: new SchoolYearApi(configuration, basePath, http),
  statistics: new StatisticsApi(configuration, basePath, http),
  studentOnActivity: new StudentOnActivityApi(configuration, basePath, http),
  studentOnSchoolYear: new StudentOnSchoolYearApi(configuration, basePath, http),
  userRequests: new UserRequestsApi(configuration, basePath, http),
  users: new UsersApi(configuration, basePath, http),
};
