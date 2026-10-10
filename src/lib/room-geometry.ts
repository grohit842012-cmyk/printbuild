import type { Opening, RoomRect, FloorPlate } from './design-types';

export type RoomWall = 'N' | 'S' | 'W' | 'E';
export const ROOM_WALLS: RoomWall[] = ['N', 'S', 'W', 'E'];

/** Match geometrically, including openings owned by neighbouring rooms. */
export function openingWall(room: RoomRect, o: Opening): RoomWall | undefined {
  const x1 = Math.min(o.x1, o.x2), x2 = Math.max(o.x1, o.x2);
  const y1 = Math.min(o.y1, o.y2), y2 = Math.max(o.y1, o.y2);
  const tol = 0.08;
  if (x2 > room.x + tol && x1 < room.x + room.w - tol && Math.abs(y2 - y1) < tol) {
    if (Math.abs(y1 - room.y) < tol) return 'N';
    if (Math.abs(y1 - room.y - room.h) < tol) return 'S';
  }
  if (y2 > room.y + tol && y1 < room.y + room.h - tol && Math.abs(x2 - x1) < tol) {
    if (Math.abs(x1 - room.x) < tol) return 'W';
    if (Math.abs(x1 - room.x - room.w) < tol) return 'E';
  }
  return undefined;
}

export function furnitureWallFor(room: RoomRect, openings: Opening[], exclude?: RoomWall): RoomWall | undefined {
  const occupied = new Set(openings.map(o => openingWall(room, o)).filter(Boolean));
  if (room.doorWall) occupied.add(room.doorWall);
  if (exclude) occupied.add(exclude);
  return ROOM_WALLS.find(side => !occupied.has(side));
}

/** Reserve after all doors exist, so shared-wall doors cannot be overlooked. */
export function reserveFurnitureWalls(plate: FloorPlate, balconyWall?: RoomWall): FloorPlate {
  const doors = plate.openings.filter(o => o.kind === 'door');
  const reserved = plate.rooms.map(room => {
    const side = furnitureWallFor(room, doors, balconyWall) ?? furnitureWallFor(room, doors);
    return { room, side };
  });
  return {
    ...plate,
    rooms: plate.rooms.map((room, i) => ({ ...room, furnitureWall: reserved[i].side })),
    openings: plate.openings.filter(o => o.kind === 'door' || !reserved.some(({ room, side }) => side && openingWall(room, o) === side)),
  };
}