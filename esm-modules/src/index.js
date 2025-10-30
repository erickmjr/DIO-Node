import { connectToDatabase, disconnectDatabase } from "./utils/database.mjs";

import { getDataFromApi } from "./utils/api.js";

connectToDatabase("my-database");
disconnectDatabase("my-database");
getDataFromApi();