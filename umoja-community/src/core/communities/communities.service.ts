import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community, CreateCommunityDto } from './community.model';

@Injectable()
export class CommunitiesService {
  private readonly communities: Community[] = [
    {
      id: '1',
      name: 'Umoja Builders',
      description: 'Developers and creators building community tools.',
      type: 'public',
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }

    const term = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date().toISOString(),
    };

    this.communities.push(community);
    return community;
  }
}
