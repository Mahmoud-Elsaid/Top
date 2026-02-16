import { FooterDto, PolicyDto } from '@/dashboard/types/settings';
import { API_BASE_URL } from '@/lib/constants';

class FooterApi {
    private appendPolicy(formData: FormData, prefix: string, policy?: PolicyDto) {
        if (!policy) return;

        formData.append(`${prefix}.title`, policy.title || '');
        formData.append(`${prefix}.introduction`, policy.introduction || '');

        if (policy.sections) {
            policy.sections.forEach((section, index) => {
                formData.append(`${prefix}.sections[${index}].title`, section.title || '');
                formData.append(`${prefix}.sections[${index}].content`, section.content || '');
            });
        }
    }

    private async request<T>(url: string, options?: RequestInit): Promise<T> {
        const token = localStorage.getItem('accessToken');

        // Check if body is FormData to avoid setting Content-Type header manually
        const isFormData = options?.body instanceof FormData;

        const headers: HeadersInit = {
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options?.headers,
        };

        if (!isFormData) {
            (headers as Record<string, string>)['Content-Type'] = 'application/json';
        }

        const response = await fetch(url, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `HTTP Error: ${response.status}`);
        }

        // Handle empty responses
        const contentLength = response.headers.get("Content-Length");
        if (contentLength === "0") {
            return {} as T;
        }

        return response.json();
    }

    async getFooter(): Promise<FooterDto> {
        return this.request<FooterDto>(`${API_BASE_URL}/api/footer`);
    }

    async createOrUpdateFooter(data: FooterDto, logoFile?: File, aboutUsImage?: File): Promise<{ message: string; data: FooterDto }> {
        const formData = new FormData();

        formData.append('companyName', data.companyName);
        formData.append('description', data.description);

        // Append nested objects - Helper to flatten simple nested structures if needed, 
        // but looking at backend MapToEntity, it likely expects flat keys or specific structure.
        // However, [FromForm] with complex objects usually requires "Contact.Address" syntax.

        if (data.contact) {
            if (data.contact.address) formData.append('contact.address', data.contact.address);
            if (data.contact.city) formData.append('contact.city', data.contact.city);
            if (data.contact.country) formData.append('contact.country', data.contact.country);
            if (data.contact.phone) formData.append('contact.phone', data.contact.phone);
            if (data.contact.secondaryPhone) formData.append('contact.secondaryPhone', data.contact.secondaryPhone);
            if (data.contact.email) formData.append('contact.email', data.contact.email);
            if (data.contact.secondaryEmail) formData.append('contact.secondaryEmail', data.contact.secondaryEmail);
            if (data.contact.whatsAppNumber) formData.append('contact.whatsAppNumber', data.contact.whatsAppNumber);
            if (data.contact.workingHoursWeekdays) formData.append('contact.workingHoursWeekdays', data.contact.workingHoursWeekdays);
            if (data.contact.workingHoursFriday) formData.append('contact.workingHoursFriday', data.contact.workingHoursFriday);
            if (data.contact.locationUrl) formData.append('contact.locationUrl', data.contact.locationUrl);
        }

        if (data.aboutUs) {
            formData.append('aboutUs.title', data.aboutUs.title || '');
            formData.append('aboutUs.description', data.aboutUs.description || '');
            formData.append('aboutUs.mission', data.aboutUs.mission || '');
            formData.append('aboutUs.vision', data.aboutUs.vision || '');
            // Values is a list
            if (data.aboutUs.values) {
                data.aboutUs.values.forEach((val, index) => {
                    formData.append(`aboutUs.values[${index}]`, val);
                });
            }
        }

        // Links lists
        if (data.companyLinks) {
            data.companyLinks.forEach((link, index) => {
                formData.append(`companyLinks[${index}].title`, link.title);
                formData.append(`companyLinks[${index}].url`, link.url);
                formData.append(`companyLinks[${index}].order`, link.order.toString());
            });
        }

        if (data.supportLinks) {
            data.supportLinks.forEach((link, index) => {
                formData.append(`supportLinks[${index}].title`, link.title);
                formData.append(`supportLinks[${index}].url`, link.url);
                formData.append(`supportLinks[${index}].order`, link.order.toString());
            });
        }

        // Policies
        this.appendPolicy(formData, 'privacyPolicy', data.privacyPolicy);
        this.appendPolicy(formData, 'termsOfService', data.termsOfService);
        this.appendPolicy(formData, 'returnsPolicy', data.returnsPolicy);

        if (logoFile) {
            formData.append('logo', logoFile);
        }

        if (aboutUsImage) {
            formData.append('aboutUsImage', aboutUsImage);
        }

        return this.request<{ message: string; data: FooterDto }>(`${API_BASE_URL}/api/footer/create-or-update`, {
            method: 'POST',
            body: formData,
        });
    }
}

export const footerApi = new FooterApi();
