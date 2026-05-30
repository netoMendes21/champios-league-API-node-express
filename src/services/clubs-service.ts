import * as repository from "../repositories/clubs-repository";
import * as HttpResponse from "../utils/http-helpers";

export const getClubService = async () => {
  const data = await repository.findAllClubs();
  const response = await HttpResponse.ok(data);

  return response;
};
