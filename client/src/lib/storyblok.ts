import { getStoryblokApi } from '@storyblok/react';

export const storyblokApi = getStoryblokApi();

export const STORYBLOK_TOKEN = '9RHTfzzdSXrbjrloBjxpfAtt';

export const getStory = async (slug: string) => {
  try {
    const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
      version: 'published',
      token: STORYBLOK_TOKEN,
    });
    return data;
  } catch (error) {
    console.error('Error fetching story:', error);
    return null;
  }
};

export const getStories = async () => {
  try {
    const { data } = await storyblokApi.get('cdn/stories', {
      version: 'published',
      token: STORYBLOK_TOKEN,
    });
    return data;
  } catch (error) {
    console.error('Error fetching stories:', error);
    return null;
  }
};

// Server alerts functions using Storyblok
export const getServerAlerts = async () => {
  try {
    const { data } = await storyblokApi.get('cdn/stories/server-alerts', {
      version: 'published',
      token: STORYBLOK_TOKEN,
    });
    return data?.story?.content?.alerts || [];
  } catch (error) {
    console.error('Error fetching server alerts:', error);
    return [];
  }
};

export const createServerAlert = async (alert: {
  tableNumber: number;
  message: string;
}) => {
  try {
    // Create a new story for the alert
    const alertStory = {
      name: `Alert-${Date.now()}`,
      slug: `alert-${Date.now()}`,
      content: {
        component: 'serverAlert',
        tableNumber: alert.tableNumber,
        message: alert.message,
        timestamp: new Date().toISOString(),
        status: 'pending'
      }
    };

    // In a real implementation, you would use Storyblok's management API
    // For now, we'll simulate by storing in localStorage and updating the main alerts story
    const existingAlerts = JSON.parse(localStorage.getItem('serverAlerts') || '[]');
    const newAlert = {
      id: Date.now(),
      ...alert,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    
    existingAlerts.push(newAlert);
    localStorage.setItem('serverAlerts', JSON.stringify(existingAlerts));
    
    return { success: true, alert: newAlert };
  } catch (error) {
    console.error('Error creating server alert:', error);
    return { success: false, error: 'Failed to create alert' };
  }
};

export const updateServerAlertStatus = async (alertId: number, status: 'pending' | 'completed') => {
  try {
    const existingAlerts = JSON.parse(localStorage.getItem('serverAlerts') || '[]');
    const alertIndex = existingAlerts.findIndex((alert: any) => alert.id === alertId);
    
    if (alertIndex !== -1) {
      existingAlerts[alertIndex].status = status;
      if (status === 'completed') {
        existingAlerts[alertIndex].completedAt = new Date().toISOString();
      }
      localStorage.setItem('serverAlerts', JSON.stringify(existingAlerts));
      return { success: true, alert: existingAlerts[alertIndex] };
    }
    
    return { success: false, error: 'Alert not found' };
  } catch (error) {
    console.error('Error updating alert status:', error);
    return { success: false, error: 'Failed to update alert' };
  }
};

export const deleteServerAlert = async (alertId: number) => {
  try {
    const existingAlerts = JSON.parse(localStorage.getItem('serverAlerts') || '[]');
    const filteredAlerts = existingAlerts.filter((alert: any) => alert.id !== alertId);
    localStorage.setItem('serverAlerts', JSON.stringify(filteredAlerts));
    return { success: true };
  } catch (error) {
    console.error('Error deleting alert:', error);
    return { success: false, error: 'Failed to delete alert' };
  }
}; 