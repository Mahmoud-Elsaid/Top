export interface FooterLinkDto {
    title: string;
    url: string;
    order: number;
}

export interface ContactInfoDto {
    address: string;
    city?: string;
    country?: string;
    phone: string;
    secondaryPhone?: string;
    email: string;
    secondaryEmail?: string;
    whatsAppNumber?: string;
    workingHoursWeekdays?: string;
    workingHoursFriday?: string;
    locationUrl?: string;
}

export interface AboutUsSectionDto {
    title: string;
    description: string;
    mission: string;
    vision: string;
    values: string[];
    imageUrl?: string;
}

export interface PolicySectionDto {
    title: string;
    content: string;
}

export interface PolicyDto {
    title: string;
    introduction: string;
    sections: PolicySectionDto[];
}

export interface FooterDto {
    id?: string;
    logoUrl?: string;
    companyName: string;
    description: string;
    companyLinks: FooterLinkDto[];
    supportLinks: FooterLinkDto[];
    contact: ContactInfoDto;
    aboutUs: AboutUsSectionDto;
    privacyPolicy?: PolicyDto;
    termsOfService?: PolicyDto;
    returnsPolicy?: PolicyDto;
}
