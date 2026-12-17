import {
  createLoader,
  createSerializer,
  parseAsStringLiteral,
} from "nuqs/server";

export const newVersionSearchParams = {
  origin: parseAsStringLiteral(["list"] as const),
};
export const loadNewVersionSearchParams = createLoader(newVersionSearchParams);
export const serializeNewVersionSearchParams = createSerializer(
  newVersionSearchParams,
);
