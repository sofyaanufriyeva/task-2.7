async function loadResources() {
    const response = await fetch('./resources.json')
    return await response.json()
}

function normalizeQuery(word = '') {
    return word.trim().toLowerCase()
}

function searchResources(resources, word = '') {
    const normalizedWord = normalizeQuery(word)

    if (normalizedWord === '') {
        return resources
    }

    return resources.filter(item => {
        return normalizeQuery(item.title).includes(normalizedWord)
    })
}

function filterResources(resources, category = '') {
    const normalizedCategory = normalizeQuery(category)

    if (normalizedCategory === '') {
        return resources
    }

    return resources.filter(item => {
        return normalizeQuery(item.category) === normalizedCategory
    })
}

function sortResources(resources) {
    return [...resources].sort((a, b) => a.title.localeCompare(b.title))
}

function formatResource(resource) {
    return `${resource.title} (${resource.category}, ${resource.free ? 'бесплатно' : 'платно'}, ${resource.duration} мин)`
}

function getResourceLabels(resources, word = '', category = '') {
    const found = searchResources(resources, word)
    const filtered = filterResources(found, category)
    const sorted = sortResources(filtered)

    return sorted.map(item => formatResource(item))
}

loadResources().then(resources => {
    const htmlOnly = getResourceLabels(resources, '', 'HTML')
    const javascript = getResourceLabels(resources, 'javascript', 'JavaScript')
    const noMatch = getResourceLabels(resources, 'html', 'CSS')
    const all = getResourceLabels(resources, '', '')

    console.log('Пустой запрос + HTML: ', htmlOnly.length, htmlOnly)
    console.log('javascript + JavaScript: ', javascript.length, javascript)
    console.log('html + CSS: ', noMatch.length, noMatch)
    console.log('Пустой запрос + пустая категория: ', all.length, all)

    console.log('Исходные названия: ', resources.map(item => item.title))
})